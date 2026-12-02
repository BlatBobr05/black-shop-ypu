// Telegram Mini App bridge для Black Shop.
// Подключается после telegram-web-app.js и до основного бандла.
(function () {
  if (!window.Telegram || !window.Telegram.WebApp) {
    console.warn("Открыто вне Telegram — Mini App API недоступен");
    return;
  }
  const tg = window.Telegram.WebApp;

  // Растягиваем на весь экран и применяем тему
  tg.ready();
  tg.expand();
  tg.setHeaderColor("#0B0A0F");
  tg.setBackgroundColor("#0B0A0F");

  // Данные пользователя Telegram (авторизация без пароля)
  window.BlackShopTG = {
    user: tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null,
    initData: tg.initData || "",

    // Заголовок с данными авторизации для запросов к серверу
    authHeaders: function () {
      return { "x-telegram-init-data": this.initData };
    },

    // API сервера
    api: async function (path, options) {
      options = options || {};
      options.headers = Object.assign(
        { "Content-Type": "application/json" },
        this.authHeaders(),
        options.headers || {}
      );
      const res = await fetch("/api" + path, options);
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }
      return res.json();
    },

    getProducts: function () {
      return this.api("/products");
    },
    getOrders: function () {
      return this.api("/orders");
    },
    createOrder: function (productId, quantity) {
      return this.api("/orders", {
        method: "POST",
        body: JSON.stringify({ product_id: productId, quantity: quantity }),
      });
    },
    addProduct: function (p) {
      return this.api("/products", {
        method: "POST",
        body: JSON.stringify(p),
      });
    },

    // Всплывающее окно Telegram
    alert: function (msg) {
      if (tg.showAlert) tg.showAlert(msg);
      else alert(msg);
    },
    haptic: function () {
      if (tg.HapticFeedback) tg.HapticFeedback.impactOccurred("light");
    },
  };

  console.log("Telegram Mini App готов, пользователь:", window.BlackShopTG.user);
})();
