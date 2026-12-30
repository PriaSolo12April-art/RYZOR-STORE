// RYZOR STORE — Supabase Client, Auth, Storage & LocalStorage Fallback
window.RYZOR_CONFIG = {
  SUPABASE_URL: localStorage.getItem("ryzor_supabase_url") || "",
  SUPABASE_ANON_KEY: localStorage.getItem("ryzor_supabase_key") || "",
  WHATSAPP_NUMBER: localStorage.getItem("rizky_whatsapp") || "6281234567890",
  STORE_NAME: localStorage.getItem("ryzor_store_name") || "RYZOR STORE"
};

window.RyzorDB = {
  isConfigured() {
    return Boolean(window.RYZOR_CONFIG.SUPABASE_URL && window.RYZOR_CONFIG.SUPABASE_ANON_KEY);
  },
  getToken() {
    return localStorage.getItem("ryzor_access_token") || window.RYZOR_CONFIG.SUPABASE_ANON_KEY;
  },
  async request(path, options = {}) {
    if (!this.isConfigured()) return null;
    const url = `${window.RYZOR_CONFIG.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/${path}`;
    const headers = {
      apikey: window.RYZOR_CONFIG.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${this.getToken()}`,
      "Content-Type": "application/json",
      ...(options.headers || {})
    };
    const res = await fetch(url, { ...options, headers });
    if (!res.ok) throw new Error(await res.text());
    return res.status === 204 ? null : res.json();
  },
  async signIn(email, password) {
    if (!this.isConfigured()) return { user: { email, role: "admin" }, local: true };
    const url = `${window.RYZOR_CONFIG.SUPABASE_URL.replace(/\/$/, "")}/auth/v1/token?grant_type=password`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        apikey: window.RYZOR_CONFIG.SUPABASE_ANON_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error_description || data.msg || "Login gagal");
    localStorage.setItem("ryzor_access_token", data.access_token);
    return data;
  },
  async uploadImage(file, pathPrefix = "products") {
    if (!this.isConfigured()) {
      return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }
    const fileName = `${pathPrefix}/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const url = `${window.RYZOR_CONFIG.SUPABASE_URL.replace(/\/$/, "")}/storage/v1/object/ryzor-assets/${fileName}`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        apikey: window.RYZOR_CONFIG.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${this.getToken()}`,
        "Content-Type": file.type
      },
      body: file
    });
    if (!res.ok) throw new Error("Gagal upload gambar ke Supabase Storage");
    return `${window.RYZOR_CONFIG.SUPABASE_URL.replace(/\/$/, "")}/storage/v1/object/public/ryzor-assets/${fileName}`;
  }
};
