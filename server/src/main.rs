use axum::{
    extract::State,
    http::{header, StatusCode},
    routing::{get, post},
    Json, Router,
};
use hmac::{Hmac, Mac};
use rusqlite::Connection;
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tower_http::compression::CompressionLayer;
use tower_http::cors::CorsLayer;
use tower_http::services::ServeDir;

type Db = Arc<Mutex<Connection>>;

#[derive(Clone)]
struct AppState {
    db: Db,
    bot_token: String,
    admin_id: Option<i64>,
}

// ---------- Модели ----------

#[derive(Serialize, Deserialize, Clone)]
struct Product {
    id: i64,
    title: String,
    description: String,
    price: f64,
    category: String,
    stock: i64,
}

#[derive(Serialize, Deserialize, Clone)]
struct Order {
    id: i64,
    user_id: i64,
    product_id: i64,
    quantity: i64,
    status: String,
    created_at: String,
}

#[derive(Serialize)]
struct User {
    tg_id: i64,
    username: Option<String>,
    role: String,
}

#[derive(Deserialize)]
struct InitDataRequest {
    init_data: String,
}

#[derive(Deserialize)]
struct NewProduct {
    title: String,
    description: String,
    price: f64,
    category: String,
    stock: i64,
}

#[derive(Deserialize)]
struct NewOrder {
    product_id: i64,
    quantity: i64,
}

// ---------- Авторизация Telegram Mini App ----------

/// Проверка подписи initData из Telegram Web App.
/// Формат: secret = HMAC_SHA256(key="WebAppData", data=BOT_TOKEN),
/// hash = HMAC_SHA256(key=secret, data=data_check_string).
fn verify_init_data(init_data: &str, bot_token: &str) -> Option<(i64, Option<String>)> {
    let mut pairs: Vec<(&str, &str)> = init_data
        .split('&')
        .filter_map(|p| p.split_once('='))
        .collect();
    let hash = pairs
        .iter()
        .find(|(k, _)| *k == "hash")
        .map(|(_, v)| v.to_string())?;
    pairs.retain(|(k, _)| *k != "hash");
    pairs.sort();
    let data_check = pairs
        .iter()
        .map(|(k, v)| format!("{}={}", k, v))
        .collect::<Vec<_>>()
        .join("\n");

    let mut secret_mac = Hmac::<sha2::Sha256>::new_from_slice(b"WebAppData").ok()?;
    secret_mac.update(bot_token.as_bytes());
    let secret = secret_mac.finalize().into_bytes();

    let mut mac = Hmac::<sha2::Sha256>::new_from_slice(&secret).ok()?;
    mac.update(data_check.as_bytes());
    if mac.verify_slice(hex::decode(hash).ok()?.as_slice()).is_err() {
        return None;
    }

    // Достаём пользователя
    let mut tg_id = None;
    let mut username = None;
    for (k, v) in pairs {
        match k {
            "id" => tg_id = v.parse::<i64>().ok(),
            "username" => username = Some(urldecode(v)),
            _ => {}
        }
    }
    tg_id.map(|id| (id, username))
}

fn urldecode(s: &str) -> String {
    let mut out = Vec::new();
    let bytes = s.as_bytes();
    let mut i = 0;
    while i < bytes.len() {
        match bytes[i] {
            b'%' if i + 2 < bytes.len() => {
                if let Ok(b) = u8::from_str_radix(&s[i + 1..i + 3], 16) {
                    out.push(b);
                    i += 3;
                } else {
                    out.push(bytes[i]);
                    i += 1;
                }
            }
            b => {
                out.push(b);
                i += 1;
            }
        }
    }
    String::from_utf8_lossy(&out).to_string()
}

fn auth_user(state: &AppState, init_data: &str) -> Result<User, (StatusCode, String)> {
    let (tg_id, username) = verify_init_data(init_data, &state.bot_token)
        .ok_or((StatusCode::UNAUTHORIZED, "Неверная подпись initData".into()))?;

    let db = state.db.lock().unwrap();
    let role: String = db
        .query_row(
            "SELECT role FROM users WHERE tg_id = ?1",
            [tg_id],
            |r| r.get(0),
        )
        .unwrap_or_else(|_| {
            let default_role = if state.admin_id == Some(tg_id) {
                "admin".to_string()
            } else {
                "buyer".to_string()
            };
            db.execute(
                "INSERT INTO users (tg_id, username, role) VALUES (?1, ?2, ?3)",
                rusqlite::params![tg_id, username, default_role],
            )
            .ok();
            default_role
        });

    Ok(User {
        tg_id,
        username,
        role,
    })
}

// ---------- Обработчики ----------

async fn auth(
    State(state): State<AppState>,
    Json(req): Json<InitDataRequest>,
) -> Result<Json<User>, (StatusCode, String)> {
    let user = auth_user(&state, &req.init_data)?;
    Ok(Json(user))
}

async fn list_products(State(state): State<AppState>) -> Json<Vec<Product>> {
    let db = state.db.lock().unwrap();
    let mut stmt = db
        .prepare("SELECT id, title, description, price, category, stock FROM products ORDER BY id")
        .unwrap();
    let products = stmt
        .query_map([], |r| {
            Ok(Product {
                id: r.get(0)?,
                title: r.get(1)?,
                description: r.get(2)?,
                price: r.get(3)?,
                category: r.get(4)?,
                stock: r.get(5)?,
            })
        })
        .unwrap()
        .filter_map(Result::ok)
        .collect();
    Json(products)
}

async fn add_product(
    State(state): State<AppState>,
    headers: header::HeaderMap,
    Json(req): Json<NewProduct>,
) -> Result<Json<Product>, (StatusCode, String)> {
    let init_data = headers
        .get("x-telegram-init-data")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    let user = auth_user(&state, init_data)?;
    if user.role != "admin" && user.role != "moderator" {
        return Err((StatusCode::FORBIDDEN, "Только админ или модератор".into()));
    }
    let db = state.db.lock().unwrap();
    db.execute(
        "INSERT INTO products (title, description, price, category, stock) VALUES (?1, ?2, ?3, ?4, ?5)",
        rusqlite::params![req.title, req.description, req.price, req.category, req.stock],
    )
    .map_err(|e| (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()))?;
    let id = db.last_insert_rowid();
    Ok(Json(Product {
        id,
        title: req.title,
        description: req.description,
        price: req.price,
        category: req.category,
        stock: req.stock,
    }))
}

async fn create_order(
    State(state): State<AppState>,
    headers: header::HeaderMap,
    Json(req): Json<NewOrder>,
) -> Result<Json<Order>, (StatusCode, String)> {
    let init_data = headers
        .get("x-telegram-init-data")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    let user = auth_user(&state, init_data)?;
    let db = state.db.lock().unwrap();
    // Проверяем наличие товара
    let stock: i64 = db
        .query_row(
            "SELECT stock FROM products WHERE id = ?1",
            [req.product_id],
            |r| r.get(0),
        )
        .map_err(|_| (StatusCode::NOT_FOUND, "Товар не найден".into()))?;
    if stock < req.quantity {
        return Err((StatusCode::BAD_REQUEST, "Недостаточно товара".into()));
    }
    db.execute(
        "UPDATE products SET stock = stock - ?1 WHERE id = ?2",
        rusqlite::params![req.quantity, req.product_id],
    )
    .map_err(|e| (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()))?;
    db.execute(
        "INSERT INTO orders (user_id, product_id, quantity, status, created_at) VALUES (?1, ?2, ?3, 'pending', datetime('now'))",
        rusqlite::params![user.tg_id, req.product_id, req.quantity],
    )
    .map_err(|e| (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()))?;
    let id = db.last_insert_rowid();
    Ok(Json(Order {
        id,
        user_id: user.tg_id,
        product_id: req.product_id,
        quantity: req.quantity,
        status: "pending".into(),
        created_at: "now".into(),
    }))
}

async fn list_orders(
    State(state): State<AppState>,
    headers: header::HeaderMap,
) -> Result<Json<Vec<Order>>, (StatusCode, String)> {
    let init_data = headers
        .get("x-telegram-init-data")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    let user = auth_user(&state, init_data)?;
    let db = state.db.lock().unwrap();
    let mut stmt = if user.role == "admin" || user.role == "moderator" {
        db.prepare("SELECT id, user_id, product_id, quantity, status, created_at FROM orders ORDER BY id DESC")
            .unwrap()
    } else {
        let mut s = db
            .prepare("SELECT id, user_id, product_id, quantity, status, created_at FROM orders WHERE user_id = ?1 ORDER BY id DESC")
            .unwrap();
        // для простоты возвращаем по пользователю
        let orders = s
            .query_map([user.tg_id], map_order)
            .unwrap()
            .filter_map(Result::ok)
            .collect::<Vec<_>>();
        return Ok(Json(orders));
    };
    let orders = stmt.query_map([], map_order).unwrap().filter_map(Result::ok).collect();
    Ok(Json(orders))
}

fn map_order(r: &rusqlite::Row) -> rusqlite::Result<Order> {
    Ok(Order {
        id: r.get(0)?,
        user_id: r.get(1)?,
        product_id: r.get(2)?,
        quantity: r.get(3)?,
        status: r.get(4)?,
        created_at: r.get(5)?,
    })
}

// ---------- Запуск ----------

#[derive(Deserialize)]
struct DbRequest {
    sql: String,
    #[serde(default)]
    binds: Vec<serde_json::Value>,
}

fn json_to_sql_value(v: &serde_json::Value) -> rusqlite::types::Value {
    match v {
        serde_json::Value::Null => rusqlite::types::Value::Null,
        serde_json::Value::Bool(b) => rusqlite::types::Value::Integer(*b as i64),
        serde_json::Value::Number(n) => {
            if let Some(i) = n.as_i64() {
                rusqlite::types::Value::Integer(i)
            } else {
                rusqlite::types::Value::Real(n.as_f64().unwrap_or(0.0))
            }
        }
        serde_json::Value::String(s) => rusqlite::types::Value::Text(s.clone()),
        other => rusqlite::types::Value::Text(other.to_string()),
    }
}

async fn db_proxy(
    State(state): State<AppState>,
    Json(req): Json<DbRequest>,
) -> Json<serde_json::Value> {
    let sql = req.sql.trim().to_string();
    let first_word: String = sql
        .split_whitespace()
        .next()
        .unwrap_or("")
        .to_lowercase()
        .chars()
        .filter(|c| c.is_ascii_alphabetic())
        .collect();
    if !matches!(first_word.as_str(), "select" | "insert" | "update" | "delete") {
        return Json(serde_json::json!({
            "success": false,
            "message": "Разрешены только запросы select / insert / update / delete"
        }));
    }
    let params: Vec<rusqlite::types::Value> =
        req.binds.iter().map(json_to_sql_value).collect();
    let db = state.db.clone();
    let is_select = first_word == "select";
    let result = tokio::task::spawn_blocking(move || {
        let conn = db.lock().unwrap();
        if is_select {
            let mut stmt = conn.prepare(&sql)?;
            let col_names: Vec<String> = stmt
                .column_names()
                .iter()
                .map(|s| s.to_string())
                .collect();
            let rows = stmt.query_map(rusqlite::params_from_iter(params.iter()), |row| {
                let mut obj = serde_json::Map::new();
                for (i, name) in col_names.iter().enumerate() {
                    let val: rusqlite::types::Value = row.get(i)?;
                    let jv = match val {
                        rusqlite::types::Value::Null => serde_json::Value::Null,
                        rusqlite::types::Value::Integer(x) => serde_json::Value::from(x),
                        rusqlite::types::Value::Real(x) => serde_json::Value::from(x),
                        rusqlite::types::Value::Text(s) => serde_json::Value::from(s),
                        rusqlite::types::Value::Blob(b) => {
                            serde_json::Value::from(String::from_utf8_lossy(&b).to_string())
                        }
                    };
                    obj.insert(name.clone(), jv);
                }
                Ok(obj)
            })?;
            let mut data = Vec::new();
            for row in rows {
                data.push(row?);
            }
            Ok::<serde_json::Value, rusqlite::Error>(serde_json::json!({
                "success": true,
                "data": data
            }))
        } else {
            let affected = conn.execute(&sql, rusqlite::params_from_iter(params.iter()))?;
            Ok(serde_json::json!({
                "success": true,
                "data": { "rowsAffected": affected }
            }))
        }
    })
    .await;

    let payload = match result {
        Ok(Ok(value)) => value,
        Ok(Err(e)) => serde_json::json!({ "success": false, "message": e.to_string() }),
        Err(e) => serde_json::json!({ "success": false, "message": e.to_string() }),
    };
    Json(payload)
}

#[tokio::main]
async fn main() {
    // Токен бота и ID администратора вшиты в код.
    // Если задать переменные окружения BOT_TOKEN / ADMIN_ID — они имеют приоритет.
    let bot_token = std::env::var("BOT_TOKEN")
        .unwrap_or_else(|_| "9203395146:AAFopxgDAqkAH5IZji-Fyap3c2I8r5JHF1Q".to_string());
    let admin_id = std::env::var("ADMIN_ID")
        .ok()
        .and_then(|v| v.parse().ok())
        .or(Some(1237729428));

    let db = Connection::open("blackshop.db").expect("не удалось открыть базу");
    db.execute_batch(
        "CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT DEFAULT '', category TEXT DEFAULT 'other', price REAL NOT NULL DEFAULT 0, old_price REAL DEFAULT 0, stock INTEGER NOT NULL DEFAULT 0, image_url TEXT DEFAULT '', badge TEXT DEFAULT '', status TEXT NOT NULL DEFAULT 'active', sales_count INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS shop_users (id TEXT PRIMARY KEY, login TEXT UNIQUE NOT NULL, nickname TEXT DEFAULT '', contact TEXT DEFAULT '', pass_hash TEXT DEFAULT '', pass_salt TEXT DEFAULT '', role TEXT NOT NULL DEFAULT 'buyer', created_at TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS shop_orders (id TEXT PRIMARY KEY, items_json TEXT NOT NULL DEFAULT '[]', total REAL NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'active', contact TEXT DEFAULT '', customer_note TEXT DEFAULT '', display_name TEXT DEFAULT '', buyer_login TEXT DEFAULT '', buyer_id TEXT DEFAULT '', created_at TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, items_json TEXT NOT NULL DEFAULT '[]', total REAL NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending', contact TEXT DEFAULT '', customer_note TEXT DEFAULT '', display_name TEXT DEFAULT '', business_user_id TEXT DEFAULT '', created_at TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS cart_items (id TEXT PRIMARY KEY, product_id TEXT NOT NULL, quantity INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS favorites (id TEXT PRIMARY KEY, product_id TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS user_profiles (id TEXT PRIMARY KEY, nickname TEXT DEFAULT '', avatar_url TEXT DEFAULT '', contact TEXT DEFAULT '', created_at TEXT NOT NULL DEFAULT '', updated_at TEXT NOT NULL DEFAULT '');
         CREATE TABLE IF NOT EXISTS user_bans (id TEXT PRIMARY KEY, login TEXT NOT NULL, reason TEXT DEFAULT '', banned_by TEXT DEFAULT '', active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT '');",
    )
    .expect("не удалось создать таблицы");

    let state = AppState {
        db: Arc::new(Mutex::new(db)),
        bot_token,
        admin_id,
    };

    let frontend_path = std::env::var("FRONTEND_DIR").unwrap_or_else(|_| "../frontend".into());

    let app = Router::new()
        .route("/api/auth", post(auth))
        .route("/api/products", get(list_products).post(add_product))
        .route("/api/orders", get(list_orders).post(create_order))
        .route("/api/health", get(|| async { "ok" }))
        .route("/api/db", post(db_proxy))
        .nest_service("/", ServeDir::new(&frontend_path).append_index_html_on_directories(true))
        .layer(CompressionLayer::new())
        .layer(CorsLayer::permissive())
        .with_state(state);

    let addr = match std::env::var("PORT") {
        Ok(p) => format!("0.0.0.0:{}", p),
        Err(_) => std::env::var("ADDR").unwrap_or_else(|_| "0.0.0.0:8080".into()),
    };
    println!("🚀 Black Shop server запущен на http://{}", addr);

    // Автопинг самого себя, чтобы бесплатный тариф Render не усыплял сервер.
    // Render сам подставляет RENDER_EXTERNAL_URL; можно задать и свой адрес в SELF_URL.
    let ping_url = std::env::var("SELF_URL")
        .or_else(|_| std::env::var("RENDER_EXTERNAL_URL"))
        .ok();
    if let Some(base) = ping_url.clone() {
        let url = format!("{}/api/health", base.trim_end_matches('/'));
        tokio::spawn(async move {
            let client = reqwest::Client::new();
            loop {
                tokio::time::sleep(std::time::Duration::from_secs(600)).await;
                if let Err(e) = client.get(&url).send().await {
                    println!("autoping: {}", e);
                }
            }
        });
        println!("autoping включён (каждые 10 минут)");
    } else {
        println!("autoping выключен: не найден RENDER_EXTERNAL_URL / SELF_URL");
    }

    let listener = tokio::net::TcpListener::bind(&addr).await.expect("не удалось занять порт");
    axum::serve(listener, app).await.unwrap();
}
