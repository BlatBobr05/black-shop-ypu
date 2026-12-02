// Мост: если платформа не отвечает (запуск в Telegram / на обычном хостинге),
// запросы к базе уходят на наш сервер (/api/db).
// Подключается после base.js и до основного бандла.
(function () {
  function initShim() {
    if (!window.lingguang || !window.lingguang.db || window.lingguang.db.__serverFallback) return;
    var db = window.lingguang.db;
    var mode = "auto";
    function serverCall(kind, req) {
      return fetch("/api/db", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: kind, sql: req.sql, binds: req.binds || [] })
      }).then(function (res) { return res.json(); });
    }
    function wrap(kind, orig) {
      return function (req) {
        if (mode === "server") return serverCall(kind, req);
        return new Promise(function (resolve, reject) {
          var settled = false;
          var timer = setTimeout(function () {
            if (settled) return;
            settled = true;
            mode = "server";
            serverCall(kind, req).then(resolve, reject);
          }, 1500);
          orig(req).then(function (v) {
            if (settled) return;
            settled = true; clearTimeout(timer); resolve(v);
          }, function (e) {
            if (settled) return;
            settled = true; clearTimeout(timer); reject(e);
          });
        });
      };
    }
    db.__serverFallback = true;
    db.query = wrap("query", db.query.bind(db));
    db.execute = wrap("execute", db.execute.bind(db));
  }
  initShim();
})();
