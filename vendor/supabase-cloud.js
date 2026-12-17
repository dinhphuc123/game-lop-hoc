// Shared Supabase REST + Auth Client (Zero external SDK needed, works in all browsers)
// GV. Phúc · PTDTNT THPT Bình Thuận
window.CloudExams = (function () {
  const CFG_KEY = "phuc_supabase_cfg_v1";
  const AUTH_KEY = "phuc_supabase_auth_v1";
  const DEFAULT_URL = "https://fceewmnzlrtiwhpiunmw.supabase.co";
  const DEFAULT_ANON_KEY = "sb_publishable_2rFu5Znoe7Sa1sNqsb_2xQ_9RuxqoJr";

  const getConfig = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CFG_KEY) || "{}");
      return { url: saved.url || DEFAULT_URL, anonKey: saved.anonKey || DEFAULT_ANON_KEY };
    } catch {
      return { url: DEFAULT_URL, anonKey: DEFAULT_ANON_KEY };
    }
  };
  const setConfig = (url, anonKey) => {
    localStorage.setItem(CFG_KEY, JSON.stringify({ url: (url || "").trim().replace(/\/$/, ""), anonKey: (anonKey || "").trim() }));
  };
  const isConfigured = () => {
    const c = getConfig();
    return Boolean(c.url && c.anonKey);
  };

  const getAuth = () => {
    try { return JSON.parse(localStorage.getItem(AUTH_KEY) || "null"); } catch { return null; }
  };
  const setAuth = (session) => {
    if (session) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    else localStorage.removeItem(AUTH_KEY);
  };

  async function req(path, opts = {}) {
    const { url, anonKey } = getConfig();
    if (!url || !anonKey) throw new Error("Chưa cấu hình Supabase URL và Anon Key.");
    const auth = getAuth();
    const headers = {
      apikey: anonKey,
      "Content-Type": "application/json",
      ...(auth?.access_token ? { Authorization: `Bearer ${auth.access_token}` } : {}),
      ...(opts.headers || {})
    };
    const res = await fetch(`${url}${path}`, { ...opts, headers });
    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.msg || data.message || data.error_description || `HTTP ${res.status}`);
    return data;
  }

  return {
    getConfig,
    setConfig,
    isConfigured,
    getUser: () => getAuth()?.user || null,
    async signIn(email, password) {
      const data = await req("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setAuth(data);
      return data.user;
    },
    signOut() {
      setAuth(null);
    },
    async listExams() {
      return (await req("/rest/v1/exams?select=*&order=created_at.desc")) || [];
    },
    async getExam(id) {
      const rows = await req(`/rest/v1/exams?id=eq.${encodeURIComponent(id)}&select=*`);
      return rows?.[0] || null;
    },
    async saveExam({ title, grade, questions }) {
      const user = getAuth()?.user;
      if (!user) throw new Error("Thầy cần đăng nhập Giáo viên trước khi lưu đề lên Cloud.");
      const rows = await req("/rest/v1/exams", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ title, grade: grade || "chung", questions, created_by: user.id })
      });
      return rows?.[0];
    },
    async deleteExam(id) {
      if (!getAuth()?.user) throw new Error("Thầy cần đăng nhập Giáo viên để xóa đề.");
      await req(`/rest/v1/exams?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
    }
  };
})();
