// RYZOR STORE — Product Catalog, Pricing (Modal & Jual), & Filter Logic
const BASE_PRODUCTS = [
  {id:"wdp-ml",name:"Top Up WDP Mobile Legends",category:"Game",icon:"◆",art:"wdp-ml",accent:"#19a8e8",description:"Weekly Diamond Pass",active:true,items:[["1 Weekly Diamond Pass",30000,27500],["2 Weekly Diamond Pass",59000,55000]]},
  {id:"ml",name:"Mobile Legends",category:"Game",icon:"✦",art:"mobile-legends",accent:"#8c5cf6",description:"Diamond, Weekly Pass & paket",active:true,priceNote:"Harga referensi dari screenshot yang kamu kirim; cek ulang ke supplier sebelum transaksi.",items:[
    ["WDP Murah — Weekly Diamond Pass",16508,15000],["Weekly Diamond Pass — Bonus Double Pass",20000,18000],["Weekly Diamond Pass — Limited",27503,25000],["Weekly Diamond Pass",30553,28000],["Weekly Diamond Pass — Instant",30553,28000],["2x Weekly Diamond Pass",61028,56000],["Monthly Epic Pack",82102,76000],["3x Weekly Diamond Pass",91842,84000],["4x Weekly Diamond Pass",122356,112000],["5x Weekly Diamond Pass",152892,140000],["Twilight Pass",163204,150000],
    ["First Top Up 200 (150+50) Diamonds",17555,15500],["First Top Up 300 (250+50) Diamonds",52444,48000],["First Top Up 500 (250+250) Diamonds",87251,80000],["First Top Up 1000 (500+500) Diamonds",175915,162000],
    ["Mid Top Up 50 Diamonds",16892,15000],["Mid Top Up 110 Diamonds",34317,31000],["Mid Top Up 250 Diamonds",83906,77000],["Mid Top Up 500 Diamonds",155609,144000],["Mid Top Up 1125 Diamonds",342130,318000],
    ["5 Diamonds",1627,1400],["30 Diamonds",3285,2900],["38 Diamonds",5848,5200],["66 Diamonds",13626,12000],["56 Diamonds",22655,20500],["112 Diamonds",34193,31000],["344 Diamonds",100946,93000],["408 Diamonds",121448,112000],["512 Diamonds",153408,142000],
    ["2000+ Diamonds",697151],["2500+ Diamonds",741681],["3000+ Diamonds",792105],["3200+ Diamonds",798065],["3400+ Diamonds",830967],["3600+ Diamonds",913000],["3800+ Diamonds",963506],["4000+ Diamonds",1004848],["4200+ Diamonds",1025346],["4400+ Diamonds",1059334],["4600+ Diamonds",1094265],["4800+ Diamonds",1140725],["5000+ Diamonds",1197965],["5200+ Diamonds",1295287],["5400+ Diamonds",1368917],["5600+ Diamonds",1394911],["5800+ Diamonds",1409196],["6000+ Diamonds",1488327],["6200+ Diamonds",1514378],["6400+ Diamonds",1540235],["6600+ Diamonds",1634113],["6800+ Diamonds",1654294],["7000+ Diamonds",1711554],["7200+ Diamonds",1711794],["7400+ Diamonds",1925052],["7600+ Diamonds",1939785],["7800+ Diamonds",2068003],["8000+ Diamonds",2081352],["8200+ Diamonds",2099742],["8500+ Diamonds",2200390],["9000+ Diamonds",2282465],["9500+ Diamonds",2284296],["10000+ Diamonds",2510656],["10500+ Diamonds",2519237],["11000+ Diamonds",2599524],["12000+ Diamonds",2738847],["13000+ Diamonds",2812648],["14000+ Diamonds",3688638],["15000+ Diamonds",3777260],["16000+ Diamonds",3902871],["17000+ Diamonds",4000643],["18000+ Diamonds",4565942],["19000+ Diamonds",4990384],["20000+ Diamonds",5707681]
  ]},
  {id:"magic-chess",name:"Magic Chess Go Go",category:"Game",icon:"✧",art:"magic-chess",accent:"#d99b38",description:"Weekly Card & Diamonds (ID)",active:true,priceNote:"Harga referensi dari screenshot Takapedia (region Indonesia); cek ulang ke supplier sebelum transaksi.",items:[
    ["Weekly Card",32576],["Weekly Card 2x",65152],["Weekly Card 3x",97728],["Weekly Card 4x",130304],["Weekly Card 5x",162880],
    ["5 Diamonds",1630],["12 (11+1) Diamonds",3584],["19 (17+2) Diamonds",5539],["28 (25+3) Diamonds",8146],["44 (40+4) Diamonds",13032],["59 (53+6) Diamonds",17267],
    ["85 (77+8) Diamonds",25084],["170 (154+16) Diamonds",50168],["240 (217+23) Diamonds",70691],["296 (256+40) Diamonds",83396],["408 (367+41) Diamonds",119555],
    ["568 (503+65) Diamonds",163858],["875 (774+101) Diamonds",252138],["2010 (1708+302) Diamonds",556397],["4830 (4003+827) Diamonds",1304010]
  ]},
  {id:"ff",name:"Free Fire",category:"Game",icon:"FF",art:"free-fire",accent:"#d5b72b",description:"Diamond & Membership",active:true,priceNote:"Harga referensi dari screenshot yang kamu kirim; cek ulang ke supplier sebelum transaksi.",items:[
    ["5 Diamonds",921],["12 Diamonds",1893],["50 Diamonds",7351],["70 Diamonds",9449],["140 Diamonds",19096],["355 Diamonds",47714],["720 Diamonds",95450],["1450 Diamonds",190866],["2180 Diamonds",285926],["3640 Diamonds",476866],
    ["Membership Mingguan Limited",20000],["Membership Mingguan",25450],["BP Card",44252],["Membership Bulanan Limited",60000],["Membership Bulanan",75146],
    ["100 Diamonds",14700],["210 Diamonds",29916],["790 Diamonds",105081],["800 Diamonds",106772],["860 Diamonds",114551],["930 Diamonds",124104],["1000 Diamonds",133762],["1050 Diamonds",140723],["1075 Diamonds",143208],["1080 Diamonds",144093],["1440 Diamonds",190968],["2200 Diamonds",263092],["2000 Diamonds",265635],["2020 Diamonds",282151],["2140 Diamonds",284759],["2720 Diamonds",360360],["3000 Diamonds",396129],["4000 Diamonds",526264],["4450 Diamonds",586283],["5500 Diamonds",724559],["6000 Diamonds",789906],["6480 Diamonds",854886],["7290 Diamonds",957402],["8010 Diamonds",1052498],["9800 Diamonds",1289051],["14580 Diamonds",1914784],["36500 Diamonds",4793717],["73100 Diamonds",9601927]
  ]},
  {id:"ff-max",name:"Free Fire MAX",category:"Game",icon:"FF",art:"free-fire-max",accent:"#8b55c8",description:"Diamond",active:true,items:[["70 Diamond",10000,9000],["140 Diamond",20000,18000],["355 Diamond",50000,46000],["720 Diamond",99000,91000],["1450 Diamond",199000,184000]]},
  {id:"pubg",name:"PUBG Mobile",category:"Game",icon:"PUBG",art:"pubg-mobile",accent:"#7b8796",description:"Unknown Cash (UC)",active:true,priceNote:"Harga referensi dari screenshot yang kamu kirim; cek ulang ke supplier sebelum transaksi.",items:[["120 UC",34364],["180 UC",51556],["240 UC",68733],["385 UC",103335],["505 UC",137688],["1320 UC",344554],["3850 UC",850433],["5170 UC",1218245],["16200 UC",3378562]]},
  {id:"hok",name:"Honor of Kings",category:"Game",icon:"HOK",art:"honor-of-kings",accent:"#7ca7d8",description:"Tokens",active:true,items:[["80 Tokens",16000,14500],["240 Tokens",49000,45000],["400 Tokens",79000,73000],["800 Tokens",159000,147000]]},
  {id:"valorant",name:"Valorant",category:"Game",icon:"V",art:"valorant",accent:"#a52a4b",description:"VP Points",active:true,items:[["125 VP",15000,13500],["420 VP",49000,45000],["700 VP",79000,73000],["1375 VP",149000,138000],["2400 VP",249000,232000],["4000 VP",399000,374000]]},
  {id:"genshin",name:"Genshin Impact",category:"Game",icon:"原",art:"genshin-impact",accent:"#8f83cb",description:"Genesis Crystal",active:true,items:[["60 Crystal",16000,14500],["300 + 30",79000,73000],["980 + 110",249000,232000],["1980 + 260",479000,446000],["Blessing",79000,72000]]},
  {id:"cod",name:"Call of Duty Mobile",category:"Game",icon:"COD",art:"call-of-duty",accent:"#87929c",description:"CP",active:true,priceNote:"Harga referensi dari screenshot yang kamu kirim; cek ulang ke supplier sebelum transaksi.",items:[
    ["31 CP",4505],["63 CP",9009],["128 CP",18018],["321 CP",45045],["645 CP",90090],
    ["800 CP",108108],["1373 CP",180180],["2060 CP",270270],["2750 CP",342342],["3564 CP",450450],
    ["5619 CP",657658],["7656 CP",900901],["15312 CP",1801802],["38280 CP",4504505],["76560 CP",9009009]
  ]},
  {id:"undawn",name:"Garena Undawn",category:"Game",icon:"U",art:"garena-undawn",accent:"#b37a59",description:"RC",active:true,items:[["60 RC",16000,14500],["300 RC",79000,73000],["600 RC",149000,138000],["1200 RC",299000,278000]]},
  {id:"fc",name:"EA SPORTS FC Mobile",category:"Game",icon:"FC",art:"fc-mobile",accent:"#b9a35b",description:"Silver & FC Points",active:true,priceNote:"Harga referensi dari screenshot yang kamu kirim; cek ulang ke supplier sebelum transaksi.",items:[
    ["39 Silver",6665],["99 Silver",16405],["499 Silver",81003],["999 Silver",163031],["1999 Silver",337341],["4999 Silver",819257],["9999 Silver",1639538],
    ["40 FC Points",6665],["100 FC Points",16405],["520 FC Points",81003],["1070 FC Points",163031],["2200 FC Points",337341],["5750 FC Points",819257],["12000 FC Points",1639538]
  ]}
];

window.RyzorProducts = {
  getOverrides() {
    return JSON.parse(localStorage.getItem("rizky_product_overrides") || "{}");
  },
  saveOverrides(ov) {
    localStorage.setItem("rizky_product_overrides", JSON.stringify(ov));
  },
  getCustom() {
    return JSON.parse(localStorage.getItem("rizky_custom_products") || "[]");
  },
  saveCustom(arr) {
    localStorage.setItem("rizky_custom_products", JSON.stringify(arr));
  },
  getAll(includeInactive = true) {
    const ov = this.getOverrides();
    const merged = [...BASE_PRODUCTS, ...this.getCustom()].map(p => ({
      ...p,
      ...(ov[p.id] || {}),
      active: (ov[p.id]?.active ?? p.active ?? true)
    }));
    return includeInactive ? merged : merged.filter(p => p.active);
  },
  addCustom({ name, category, description, price, costPrice = 0, imageUrl = "" }) {
    const custom = this.getCustom();
    const item = {
      id: "custom-" + Date.now(),
      name,
      category,
      icon: name.slice(0, 2).toUpperCase(),
      accent: "#a855f7",
      imageUrl,
      description: description || category,
      active: true,
      items: [["Paket Standar", Number(price), Number(costPrice)]]
    };
    custom.push(item);
    this.saveCustom(custom);
    return item;
  },
  toggleActive(id) {
    const ov = this.getOverrides();
    const current = this.getAll(true).find(p => p.id === id);
    ov[id] = { ...(ov[id] || {}), active: !current?.active };
    this.saveOverrides(ov);
  },
  addNominal(productId, label, price, costPrice = 0) {
    const ov = this.getOverrides();
    const p = this.getAll(true).find(x => x.id === productId);
    if (!p) return;
    const items = [...p.items, [label, Number(price), Number(costPrice)]];
    if (productId.startsWith("custom-")) {
      const custom = this.getCustom().map(x => (x.id === productId ? { ...x, items } : x));
      this.saveCustom(custom);
    } else {
      ov[productId] = { ...(ov[productId] || {}), items };
      this.saveOverrides(ov);
    }
  },
  deleteCustom(id) {
    this.saveCustom(this.getCustom().filter(p => p.id !== id));
  },
  money(n) {
    return "Rp" + Number(n || 0).toLocaleString("id-ID");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  const search = document.getElementById("gameSearch");
  const filters = document.getElementById("filters");
  if (!grid) return;

  let activeFilter = "Semua";
  const render = () => {
    const q = (search?.value || "").toLowerCase();
    const list = window.RyzorProducts.getAll(false).filter(
      p => (activeFilter === "Semua" || p.category === activeFilter) && `${p.name} ${p.description}`.toLowerCase().includes(q)
    );
    grid.innerHTML = list.map((p, i) => `
      <button class="product-card game-tile" data-product="${p.id}" style="--accent:${p.accent || "#a855f7"};--tile-index:${i}">
        <div class="tile-art">${p.imageUrl ? `<img src="${p.imageUrl}" alt="" loading="lazy">` : p.art ? `<img src="assets/game-cards/${p.art}.webp" alt="" loading="lazy">` : `<span>${p.icon || "R"}</span>`}<span class="tile-shine"></span></div>
        <div class="tile-info"><b>${p.name}</b><small>${p.description || p.category}</small><span class="tile-price">Mulai ${window.RyzorProducts.money(p.items[0]?.[1] || 0)}</span></div>
        <span class="tile-arrow">↗</span>
      </button>
    `).join("") || '<p class="tiny-note">Produk tidak ditemukan.</p>';

    document.querySelectorAll("[data-product]").forEach(el => {
      el.addEventListener("click", () => window.RyzorOrders?.openOrder(el.dataset.product));
    });
  };

  filters?.addEventListener("click", e => {
    if (!e.target.matches(".filter")) return;
    document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
    e.target.classList.add("active");
    activeFilter = e.target.dataset.filter;
    render();
  });

  search?.addEventListener("input", render);
  render();
});
