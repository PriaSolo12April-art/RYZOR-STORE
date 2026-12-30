// RYZOR STORE — Notifications, Toast & Realtime Order Watcher
window.RyzorNotify = {
  toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(this._timer);
    this._timer = setTimeout(() => el.classList.remove("show"), 2800);
  },
  watchOrders(onNewOrder) {
    let lastCount = JSON.parse(localStorage.getItem("rizky_orders") || "[]").length;
    setInterval(() => {
      const orders = JSON.parse(localStorage.getItem("rizky_orders") || "[]");
      if (orders.length > lastCount) {
        const latest = orders[0];
        this.toast(`Pesanan baru masuk: ${latest.id} (${latest.product})`);
        if (typeof onNewOrder === "function") onNewOrder(latest, orders);
      }
      lastCount = orders.length;
    }, 3000);
  }
};
