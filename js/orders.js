// RYZOR STORE — Orders, Checkout & History
const PAYMENT_GROUPS = [
  { name: "QRIS", items: [{ name: "QRIS", img: "qris.svg" }] },
  { name: "E-Wallet", items: [{ name: "DANA", img: "dana.svg" }] },
  {
    name: "Virtual Account",
    items: [
      { name: "Maybank VA", img: "maybank.svg" },
      { name: "BRIVA", img: "briva.svg" },
      { name: "Mandiri VA", img: "mandiri.svg" },
      { name: "PermataBank VA", img: "permata.svg" },
      { name: "CIMB Niaga VA", img: "cimb.svg" },
      { name: "BNI VA", img: "bni.svg" },
      { name: "BNC", img: "bnc.svg" },
      { name: "Danamon VA", img: "danamon.svg" },
      { name: "BSI VA", img: "bsi.svg" }
    ]
  },
  {
    name: "Convenience Store",
    items: [
      { name: "Alfamart", img: "alfamart.svg" },
      { name: "Indomaret", img: "indomaret.svg" }
    ]
  }
];

window.RyzorOrders = {
  getAll() {
    return JSON.parse(localStorage.getItem("rizky_orders") || "[]");
  },
  saveAll(orders) {
    localStorage.setItem("rizky_orders", JSON.stringify(orders));
  },
  create(order) {
    const orders = this.getAll();
    orders.unshift(order);
    this.saveAll(orders);
    return order;
  },
  updateStatus(id, status) {
    const orders = this.getAll().map(o => (o.id === id ? { ...o, status } : o));
    this.saveAll(orders);
    return orders;
  },
  openOrder(productId) {
    const p = window.RyzorProducts.getAll().find(x => x.id === productId);
    if (!p) return;
    const $ = id => document.getElementById(id);
    $("selectedProduct").value = p.id;
    $("modalProductName").textContent = p.name;
    $("sumProduct").textContent = p.name;
    $("priceNote").textContent = p.priceNote || "Harga pada game ini masih berupa contoh/demo. Konfirmasi harga supplier sebelum pembayaran.";
    const needsZone = ["ml", "wdp-ml", "magic-chess"].includes(p.id);
    $("zoneId").required = needsZone;
    $("zoneLabel").style.display = needsZone ? "block" : "none";
    $("zoneId").value = "";
    $("userId").value = "";
    $("nickname").value = "";
    $("whatsapp").value = "";

    this._selectedItem = null;
    this._selectedMethod = "";

    $("nominalGrid").innerHTML = p.items.map((it, i) => `
      <button type="button" class="nominal" data-item="${i}"><b>${it[0]}</b><small>${window.RyzorProducts.money(it[1])}</small></button>
    `).join("");

    $("methodGrid").innerHTML = PAYMENT_GROUPS.map((g, gi) => `
      <details class="method-group" ${gi === 0 ? "open" : ""}>
        <summary class="method-group-head">
          <span>${g.name}</span>
          <small>${g.items.map(x => x.name).join(" · ")}</small>
        </summary>
        <div class="method-group-items">
          ${g.items.map(m => `<button type="button" class="method method-with-img" data-method="${m.name}"><img src="assets/payments/${m.img}" alt="${m.name}"><span>${m.name}</span></button>`).join("")}
        </div>
      </details>
    `).join("");

    document.querySelectorAll("[data-item]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".nominal").forEach(x => x.classList.remove("selected"));
      b.classList.add("selected");
      this._selectedItem = p.items[Number(b.dataset.item)];
      $("sumNominal").textContent = this._selectedItem[0];
      $("sumTotal").textContent = window.RyzorProducts.money(this._selectedItem[1]);
    }));

    document.querySelectorAll("[data-method]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".method").forEach(x => x.classList.remove("selected"));
      b.classList.add("selected");
      this._selectedMethod = b.dataset.method;
      if ($("qrisBox")) $("qrisBox").style.display = this._selectedMethod === "QRIS" ? "flex" : "none";
    }));

    $("sumNominal").textContent = "Pilih nominal";
    $("sumTotal").textContent = "Rp0";
    if ($("qrisBox")) $("qrisBox").style.display = "none";
    $("orderModal").classList.add("show");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const closeModals = () => document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("show"));

  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeModals));
  document.querySelectorAll(".modal-backdrop").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModals(); }));

  $("orderForm")?.addEventListener("submit", e => {
    e.preventDefault();
    if (!window.RyzorOrders._selectedItem) { window.RyzorNotify?.toast("Pilih nominal terlebih dahulu."); return; }
    if (!window.RyzorOrders._selectedMethod) { window.RyzorNotify?.toast("Pilih metode pembayaran."); return; }

    const p = window.RyzorProducts.getAll().find(x => x.id === $("selectedProduct").value);
    const order = window.RyzorOrders.create({
      id: "RZR" + Date.now().toString().slice(-6),
      product: p.name,
      nominal: window.RyzorOrders._selectedItem[0],
      price: window.RyzorOrders._selectedItem[1],
      costPrice: window.RyzorOrders._selectedItem[2] || Math.round(window.RyzorOrders._selectedItem[1] * 0.92),
      method: window.RyzorOrders._selectedMethod,
      userId: $("userId").value.trim(),
      zoneId: $("zoneId").value.trim(),
      nickname: $("nickname").value.trim(),
      whatsapp: $("whatsapp").value.trim(),
      status: "Menunggu konfirmasi",
      date: new Date().toLocaleString("id-ID")
    });

    closeModals();
    window.RyzorNotify?.toast("Pesanan berhasil disimpan.");
    const msg = `Halo RYZOR STORE, saya ingin konfirmasi pesanan:\nID: ${order.id}\nProduk: ${order.product}\nNominal: ${order.nominal}\nUser ID: ${order.userId}\nZone ID: ${order.zoneId || "-"}\nMetode: ${order.method}\nTotal: ${window.RyzorProducts.money(order.price)}`;
    const wa = `https://wa.me/${window.RYZOR_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    if (confirm("Pesanan tersimpan. Buka WhatsApp untuk mengirim detail pesanan?")) window.open(wa, "_blank");
  });

  const showHistory = () => {
    const orders = window.RyzorOrders.getAll();
    $("historyList").innerHTML = orders.length
      ? orders.map(o => `<div class="history-item"><b>${o.product} — ${o.nominal}</b><span>${o.id} · ${o.date}<br>${window.RyzorProducts.money(o.price)} · ${o.method}<br>Status: ${o.status}</span></div>`).join("")
      : '<p class="tiny-note">Belum ada pesanan di browser ini.</p>';
    $("historyModal")?.classList.add("show");
  };

  $("contactLink")?.addEventListener("click", e => {
    e.preventDefault();
    window.open(`https://wa.me/${window.RYZOR_CONFIG.WHATSAPP_NUMBER}`, "_blank");
  });
  $("themeToggle")?.addEventListener("click", () => document.body.classList.toggle("light"));
  $("menuBtn")?.addEventListener("click", () => document.querySelector(".desktop-nav")?.classList.toggle("open"));
  document.querySelectorAll(".desktop-nav a").forEach(a => a.addEventListener("click", () => document.querySelector(".desktop-nav")?.classList.remove("open")));
  if ($("year")) $("year").textContent = new Date().getFullYear();

  document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === "r" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) showHistory();
  });
});
