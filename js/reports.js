// RYZOR STORE — Analytics, Chart Data, & Excel/PDF Exports
window.RyzorReports = {
  summarize(period = "all") {
    const orders = window.RyzorOrders.getAll();
    const totalRevenue = orders.reduce((acc, o) => acc + Number(o.price || 0), 0);
    const totalProfit = orders.reduce((acc, o) => acc + Math.max(0, Number(o.price || 0) - Number(o.costPrice || Math.round(Number(o.price || 0) * 0.92))), 0);
    const doneOrders = orders.filter(o => o.status.toLowerCase().includes("selesai"));
    const pendingOrders = orders.filter(o => o.status.toLowerCase().includes("menunggu") || o.status.toLowerCase().includes("pending"));

    const byProduct = {};
    const customers = {};
    orders.forEach(o => {
      byProduct[o.product] = (byProduct[o.product] || 0) + Number(o.price || 0);
      const key = o.whatsapp || o.userId || "Anonim";
      if (!customers[key]) customers[key] = { contact: key, count: 0, spent: 0, lastDate: o.date || "-" };
      customers[key].count += 1;
      customers[key].spent += Number(o.price || 0);
    });

    const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    const chartValues = days.map((_, idx) => {
      if (!orders.length) return 0;
      return orders.filter((_, oi) => oi % 7 === idx).reduce((a, b) => a + Number(b.price || 0), 0);
    });

    return {
      period,
      totalOrders: orders.length,
      totalRevenue,
      totalProfit,
      doneCount: doneOrders.length,
      pendingCount: pendingOrders.length,
      byProduct,
      customers: Object.values(customers),
      chartLabels: days,
      chartValues
    };
  },
  getPromotions() {
    return JSON.parse(localStorage.getItem("rizky_promotions") || JSON.stringify([
      { id: "promo-1", code: "RYZORNEW", title: "Diskon Member Baru 5%", discount: "5%", period: "Des 2026", status: "Aktif" },
      { id: "promo-2", code: "WDPHEMAT", title: "Promo Weekly Diamond Pass", discount: "Rp2.000", period: "Des 2026", status: "Aktif" }
    ]));
  },
  savePromotions(promos) {
    localStorage.setItem("rizky_promotions", JSON.stringify(promos));
  },
  exportExcelCSV() {
    const orders = window.RyzorOrders.getAll();
    const header = ["ID", "Tanggal", "Produk", "Nominal", "User ID", "WhatsApp", "Metode", "Total", "Status"];
    const rows = orders.map(o => [o.id, o.date || "", o.product, o.nominal, o.userId, o.whatsapp || "", o.method, o.price, o.status]);
    const csv = [header, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `RYZOR-STORE-Laporan-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  },
  exportPDF() {
    window.print();
  }
};
