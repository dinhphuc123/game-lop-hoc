// Shared Classroom Hub Dock — GV. Phúc · PTDTNT THPT Bình Thuận
(function () {
  if (document.getElementById("phuc-hub-dock")) return;
  const HUB_KEY = "toan_thpt_hub_phuc_v2";
  const DEFAULT_TEAMS = [
    { name: "Tổ 1", score: 0 }, { name: "Tổ 2", score: 0 },
    { name: "Tổ 3", score: 0 }, { name: "Tổ 4", score: 0 }
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const style = document.createElement("style");
  style.textContent = `
    #phuc-hub-dock{position:fixed;bottom:14px;right:14px;z-index:99999;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;display:flex;align-items:center;gap:6px;background:rgba(15,23,42,.92);color:#f8fafc;padding:6px 10px;border-radius:999px;border:1px solid rgba(148,163,184,.35);box-shadow:0 10px 28px rgba(2,6,23,.45);backdrop-filter:blur(8px);font-size:12px}
    #phuc-hub-dock.collapsed .phuc-hub-item{display:none}
    #phuc-hub-dock a,#phuc-hub-dock button{all:unset;cursor:pointer;padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.1);color:#f8fafc;font-weight:700;font-size:12px;display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
    #phuc-hub-dock a:hover,#phuc-hub-dock button:hover{background:rgba(59,130,246,.75)}
    #phuc-hub-dock .phuc-hub-brand{font-size:11px;color:#93c5fd;font-weight:700;padding:0 6px;border-right:1px solid rgba(148,163,184,.3)}
    #phuc-hub-score-pop{position:fixed;bottom:62px;right:14px;z-index:99999;width:270px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:16px;padding:12px;box-shadow:0 18px 40px rgba(0,0,0,.55);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:12.5px;display:none}
    #phuc-hub-score-pop.open{display:block}
    #phuc-hub-score-pop .phuc-team-row{display:flex;align-items:center;justify-content:space-between;padding:6px 8px;margin-top:6px;background:#1e293b;border-radius:9px}
    #phuc-hub-score-pop .phuc-add-btn{cursor:pointer;border:none;background:#2563eb;color:#fff;font-weight:700;font-size:11px;padding:4px 8px;border-radius:6px;margin-left:4px}
    #phuc-hub-score-pop .phuc-add-btn:hover{background:#3b82f6}
    @media print{#phuc-hub-dock,#phuc-hub-score-pop{display:none!important}}
  `;
  document.head.appendChild(style);

  const isStudent = new URLSearchParams(location.search).get("mode") === "student";
  const inIframe = window.self !== window.top;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div id="phuc-hub-dock" title="Trạm điều khiển GV. Phúc · PTDTNT THPT Bình Thuận">
      <button type="button" id="phucHubToggle" title="Thu gọn / Mở rộng">∑</button>
      <span class="phuc-hub-item phuc-hub-brand">GV. Phúc · PTDTNT THPT Bình Thuận</span>
      <a class="phuc-hub-item" id="phucHubBackLink" href="../index.html${isStudent ? "?mode=student" : ""}">← Cổng chính</a>
      ${isStudent ? "" : '<button class="phuc-hub-item" type="button" id="phucHubScoreBtn">🏆 +Điểm Tổ</button>'}
      <button class="phuc-hub-item" type="button" id="phucHubZoomOut">A-</button>
      <button class="phuc-hub-item" type="button" id="phucHubZoomIn">A+</button>
      <button class="phuc-hub-item" type="button" id="phucHubFsBtn">⛶</button>
    </div>
    <div id="phuc-hub-score-pop">
      <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;margin-bottom:6px">
        <span>🏆 Đồng bộ điểm Tổ (Cổng chính)</span>
        <button type="button" id="phucHubScoreClose" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-weight:700">✕</button>
      </div>
      <div id="phucHubTeamRows"></div>
    </div>
  `;
  document.body.appendChild(wrap);

  const dock = document.getElementById("phuc-hub-dock");
  const pop = document.getElementById("phuc-hub-score-pop");
  const rowsEl = document.getElementById("phucHubTeamRows");
  let zoom = 1;

  const loadHub = () => {
    try {
      const data = JSON.parse(localStorage.getItem(HUB_KEY) || "{}");
      if (!Array.isArray(data.teams) || !data.teams.length) data.teams = DEFAULT_TEAMS.map((t) => ({ ...t }));
      return data;
    } catch {
      return { teams: DEFAULT_TEAMS.map((t) => ({ ...t })) };
    }
  };

  const renderTeams = () => {
    rowsEl.innerHTML = loadHub().teams.map((t, i) => `
      <div class="phuc-team-row">
        <span><strong>${esc(t.name)}</strong>: <span style="color:#38bdf8;font-weight:800">${Number(t.score) || 0}đ</span></span>
        <span>
          <button class="phuc-add-btn" data-ti="${i}" data-d="10">+10</button>
          <button class="phuc-add-btn" data-ti="${i}" data-d="20">+20</button>
        </span>
      </div>
    `).join("");
  };

  document.getElementById("phucHubToggle").onclick = () => { dock.classList.toggle("collapsed"); pop.classList.remove("open"); };
  document.getElementById("phucHubFsBtn").onclick = () => document.fullscreenElement ? document.exitFullscreen?.().catch(() => {}) : document.documentElement.requestFullscreen?.().catch(() => {});
  document.getElementById("phucHubZoomIn").onclick = () => { zoom = Math.min(1.25, +(zoom + 0.05).toFixed(2)); document.body.style.zoom = zoom; };
  document.getElementById("phucHubZoomOut").onclick = () => { zoom = Math.max(0.85, +(zoom - 0.05).toFixed(2)); document.body.style.zoom = zoom; };
  document.getElementById("phucHubBackLink").onclick = (e) => {
    if (inIframe) { e.preventDefault(); window.parent.postMessage({ type: "PHUC_HUB_CLOSE" }, "*"); }
  };
  const scoreBtn = document.getElementById("phucHubScoreBtn");
  if (scoreBtn) scoreBtn.onclick = () => { pop.classList.toggle("open"); if (pop.classList.contains("open")) renderTeams(); };
  document.getElementById("phucHubScoreClose").onclick = () => pop.classList.remove("open");

  rowsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".phuc-add-btn");
    if (!btn) return;
    const hub = loadHub();
    const t = hub.teams[Number(btn.dataset.ti)];
    if (!t) return;
    t.score = (Number(t.score) || 0) + Number(btn.dataset.d);
    localStorage.setItem(HUB_KEY, JSON.stringify(hub));
    renderTeams();
  });
})();
