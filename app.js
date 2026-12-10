/* 济州·釜山·首尔 行程交互
 * 全部计算在前端完成：距离用球面距离 × 路网系数估算，
 * 不依赖任何在线路径服务，断网也能「我在哪 → 下一站」。
 */
const DAY_COLORS = {};
TRIP.days.forEach(d => DAY_COLORS[d.id] = d.color);

const PRINT_MAP = { d1: "assets/map-jeju.png", d2: "assets/map-busan-east.png", d3: "assets/map-busan-west.png", d4: "assets/map-busan-east.png", d5: "assets/map-seoul.png", d6: "assets/map-seoul.png", d7: "assets/map-seoul.png" };

const TYPE_LABEL = { flight: "航班", train: "列车", bus: "公交", sight: "景点", food: "吃饭", hotel: "住宿", market: "市场", cafe: "咖啡", event: "活动", shop: "购物", walk: "步行", taxi: "打车" };

let activeId = "all";
let map, layer, currentStop = null;

/* ---------- geo helpers ---------- */
function rad(x) { return x * Math.PI / 180; }
function haversine(a, b) {
  const R = 6371, dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}
function legInfo(a, b) {
  const d = haversine(a, b) * 1.32;
  if (d < 1.3) return { mode: "步行", min: Math.max(3, Math.round(d / 4.4 * 60)), cost: 0 };
  if (d < 10) return { mode: "打车/地铁", min: Math.round(d / 26 * 60 + 4), cost: Math.round(4800 + Math.max(0, d - 1.6) * 7600) };
  return { mode: "打车/城际", min: Math.round(d / 42 * 60 + 5), cost: Math.round(4800 + (d - 1.6) * 7600) };
}
const dwell = s => ({ sight: 75, food: 60, cafe: 40, market: 55, event: 45, hotel: 15, shop: 40, bus: 10, train: 10, flight: 45, walk: 10, taxi: 10 }[s.type] || 40);
function addMin(hhmm, m) {
  const [h, mm] = hhmm.split(":").map(Number);
  let t = h * 60 + mm + m; t = ((t % 1440) + 1440) % 1440;
  return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0");
}
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

/* ---------- links ---------- */
function naverLink(q) { return "https://map.naver.com/p/search/" + encodeURIComponent(q); }
function kakaoLink(q) { return "https://map.kakao.com/link/search/" + encodeURIComponent(q); }
function gmapLink(lat, lon, q) { return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}` + (q ? "" : ""); }

/* ---------- map ---------- */
function initMap() {
  map = L.map("map", { zoomControl: true, scrollWheelZoom: true, attributionControl: true }).setView([36.2, 127.4], 7);
  L.tileLayer("https://tile.openstreetmap.jp/{z}/{x}/{y}.png", {
    maxZoom: 18, attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  layer = L.layerGroup().addTo(map);
}

function pinIcon(num, color, now) {
  return L.divIcon({
    className: "",
    html: `<div class="pin ${now ? "now" : ""}"><span style="background:${color}">${num}</span></div>`,
    iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12]
  });
}

function popupHtml(stop, day) {
  const s = stop.shop ? TRIP.shops[stop.shop] : null;
  const q = s ? s.ko : stop.title;
  return `<div class="pop"><b>${esc(stop.title)}</b><small>${esc(stop.time)} · ${esc(stop.sub || "")}</small>
    <a class="lnk" target="_blank" rel="noopener" href="${naverLink(q)}">Naver 地图导航 ↗</a>
    <a class="lnk" target="_blank" rel="noopener" href="${gmapLink(stop.lat, stop.lon)}">Google 地图 ↗</a></div>`;
}

function drawAll() {
  layer.clearLayers();
  const groups = {};
  const DAY_CITY = { d1: "济州", d2: "釜山", d3: "釜山", d4: "釜山", d5: "首尔", d6: "首尔", d7: "首尔" };
  TRIP.days.forEach(day => {
    const city = DAY_CITY[day.id] || day.city;
    (groups[city] = groups[city] || []).push(day);
  });
  const centers = {};
  const FIXED = { "济州": [33.4996, 126.5312], "釜山": [35.1573, 129.0616], "首尔": [37.5439, 126.9520] };
  let seq = 0;
  Object.entries(groups).forEach(([city, days]) => {
    seq += 1;
    const pts = days.flatMap(d => d.stops);
    const lat = FIXED[city] ? FIXED[city][0] : pts.reduce((a, s) => a + s.lat, 0) / pts.length;
    const lon = FIXED[city] ? FIXED[city][1] : pts.reduce((a, s) => a + s.lon, 0) / pts.length;
    centers[city] = [lat, lon];
    const color = days[0].color;
    const m = L.marker([lat, lon], {
      icon: L.divIcon({
        className: "",
        html: `<div class="pin" style="width:34px;height:34px"><span style="background:${color};width:27px;height:27px;line-height:27px;font-size:12px">${seq}</span></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
      })
    }).addTo(layer);
    m.bindPopup(`<div class="pop"><b>${city} · ${days.length} 天</b><small>${days.map(d => d.date + " " + d.title).join("<br>")}</small></div>`);
  });
  const order = ["济州", "釜山", "首尔"].filter(c => centers[c]);
  if (order.length > 1) {
    L.polyline(order.map(c => centers[c]), { color: "#8a7f6d", weight: 2, dashArray: "5 7", opacity: .8 }).addTo(layer);
  }
  const pts = order.map(c => centers[c]);
  if (pts.length) map.fitBounds(pts, { padding: [60, 60], maxZoom: 8 }); else map.setView([35.9, 127.3], 7);
  document.getElementById("mapTitle").textContent = "全部行程 · 7 天";
}

function drawDay(day) {
  layer.clearLayers();
  const bounds = [];
  const pts = day.stops.map(s => [s.lat, s.lon]);
  L.polyline(pts, { color: day.color, weight: 4, opacity: .85 }).addTo(layer);
  const placed = [];
  day.stops.forEach((st, i) => {
    let lat = st.lat, lon = st.lon;
    const near = placed.filter(p => haversine(p, { lat, lon }) < 0.16).length;
    if (near > 0) {
      const ang = near * 2.3;
      lat += 0.0013 * Math.sin(ang);
      lon += 0.0016 * Math.cos(ang);
    }
    placed.push({ lat, lon });
    const m = L.marker([lat, lon], { icon: pinIcon(i + 1, day.color) }).addTo(layer);
    m.bindPopup(popupHtml(st, day));
    bounds.push([lat, lon]);
  });
  map.fitBounds(bounds, { padding: [46, 46], maxZoom: 13 });
  setTimeout(() => map.fitBounds(bounds, { padding: [46, 46], maxZoom: 13 }), 700);
  document.getElementById("mapTitle").textContent = day.date + " · " + day.city;
}

/* ---------- day panel ---------- */
function navButtons(stop) {
  const s = stop.shop ? TRIP.shops[stop.shop] : null;
  const q = s ? s.ko : stop.title;
  return `<a class="link" target="_blank" rel="noopener" href="${naverLink(q)}">Naver 导航</a>
          <a class="link" target="_blank" rel="noopener" href="${gmapLink(stop.lat, stop.lon)}">Google</a>`;
}

const TYPE_CN = { flight: "航班", train: "列车", bus: "公交", sight: "景点", food: "美食", hotel: "住宿", market: "市场", cafe: "咖啡", event: "活动", shop: "购物", walk: "步行", taxi: "打车" };
const krw = n => "₩" + Number(n).toLocaleString("en-US");
const storeKey = (dayId, i) => "trip-check:" + dayId + ":" + i;
function isDone(dayId, i) { try { return localStorage.getItem(storeKey(dayId, i)) === "1"; } catch (e) { return false; } }
function setDone(dayId, i, v) { try { v ? localStorage.setItem(storeKey(dayId, i), "1") : localStorage.removeItem(storeKey(dayId, i)); } catch (e) { } }

function renderPanel(day) {
  const el = document.getElementById("dayPanel");
  if (!day) {
    const rows = TRIP.days.map(d => `<tr data-go="${d.id}" style="cursor:pointer">
      <td style="white-space:nowrap"><b>${esc(d.date)}</b><br><span style="color:#6A7480;font-size:11.5px">${esc(d.weekday)}</span></td>
      <td><b>${esc(d.title)}</b><br><span style="color:#6A7480;font-size:12px">${esc(d.city)} · ${d.stops.length} 站</span></td>
    </tr>`).join("");
    el.innerHTML = `<div class="dayhead"><div class="k">OVERVIEW</div><h2>7 天总览</h2>
      <p>点任意一天进入详情；每站可以点左上角的圆圈打卡。</p></div>
      <table class="btable" style="max-width:100%"><tbody>${rows}</tbody></table>
      <div class="notes" style="margin-top:22px"><h4>怎么用</h4><ul>
      <li>点圆圈打卡，卡片会划掉，进度存在你手机里，关掉再开还在。</li>
      <li>点地图数字或日期，进入当天的路线、时间与导航链接。</li>
      <li>临时改计划：点「我现在在哪」，选你的位置，按路程给你排下几个点。</li>
      <li>每站右下角是参考花费，单人、韩元，不含机票酒店。</li></ul></div>`;
    el.querySelectorAll("[data-go]").forEach(tr => tr.addEventListener("click", () => select(tr.dataset.go)));
    return;
  }
  const costs = (typeof COSTS !== "undefined" && COSTS[day.id]) || [];
  let doneCount = day.stops.filter((_, i) => isDone(day.id, i)).length;
  const cards = day.stops.map((st, i) => {
    const done = isDone(day.id, i);
    const cost = costs[i] || 0;
    return `<article class="stop ${st.type}${done ? " done" : ""}" data-i="${i}">
      <button class="tick" aria-label="打卡">${done ? "<span>✓</span>" : ""}</button>
      <div class="sb">
        <div class="sm"><span class="tm">${esc(st.time)}</span>
          <span class="tag">${TYPE_CN[st.type] || "行程"}</span>
          ${cost ? `<span class="cost">${krw(cost)}</span>` : `<span class="cost free">免费</span>`}</div>
        <h3>${esc(st.title)}</h3>
        ${st.sub ? `<p>${esc(st.sub)}</p>` : ""}
        <div class="acts">${navButtons(st)}<button class="edit" data-idx="${i}">我在这</button></div>
      </div>
    </article>`;
  }).join("");
  const pct = day.stops.length ? Math.round(doneCount / day.stops.length * 100) : 0;
  el.innerHTML = `<div class="dayhead"><div class="k">${esc(day.date)} · ${esc(day.weekday)} · ${esc(day.city)}</div>
      <h2>${esc(day.title)}</h2><p>${esc(day.summary)}</p>
      <div class="prog">
        <div class="progtxt"><span>已打卡 ${doneCount}/${day.stops.length}</span><span>${pct}%</span></div>
        <i><b style="width:${pct}%"></b></i>
      </div>
    </div>
    <button class="where-inline" data-day="${day.id}">我现在在哪？→ 下一站</button>
    <div class="stops">${cards}</div>
    <div class="notes"><h4>当天提醒</h4><ul>${day.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>`;

  el.querySelectorAll(".stop").forEach(card => {
    card.querySelector(".tick").addEventListener("click", () => {
      const i = +card.dataset.i;
      const nowDone = !card.classList.contains("done");
      card.classList.toggle("done", nowDone);
      card.querySelector(".tick").innerHTML = nowDone ? "<span>✓</span>" : "";
      setDone(day.id, i, nowDone);
      const n = el.querySelectorAll(".stop.done").length;
      const p = Math.round(n / day.stops.length * 100);
      el.querySelector(".prog .progtxt span").textContent = `已打卡 ${n}/${day.stops.length}`;
      el.querySelector(".prog .progtxt span:last-child").textContent = p + "%";
      el.querySelector(".prog b").style.width = p + "%";
    });
  });
  el.querySelector(".where-inline").addEventListener("click", e => {
    const d = TRIP.days.find(x => x.id === e.target.dataset.day);
    openSheet(d.stops[0]);
  });
  el.querySelectorAll(".edit").forEach(b => b.addEventListener("click", e => {
    const st = day.stops[+e.target.dataset.idx];
    currentStop = st;
    openSheet(st);
  }));
}

/* ---------- day nav ---------- */
function renderNav() {
  const nav = document.getElementById("dayNav");
  const all = `<button class="chip ${activeId === "all" ? "on" : ""}" data-id="all"><b>总览</b><small>7 天</small></button>`;
  nav.innerHTML = all + TRIP.days.map(d =>
    `<button class="chip ${activeId === d.id ? "on" : ""}" data-id="${d.id}">
      <b><span class="dot" style="background:${d.color}"></span>${esc(d.date)}</b>
      <small>${esc(d.weekday)} · ${esc(d.city)}</small></button>`).join("");
  nav.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => select(b.dataset.id)));
}

function select(id) {
  activeId = id;
  renderNav();
  const day = TRIP.days.find(d => d.id === id);
  if (day) { renderPanel(day); drawDay(day); }
  else { renderPanel(null); drawAll(); }
  setTimeout(() => map.invalidateSize(), 60);
}

/* ---------- shops ---------- */
function shopCard(s) {
  const conf = s.conf === "high" ? "hi" : (s.conf === "low" ? "low" : "");
  const rating = s.rating && s.rating !== "—"
    ? `<span class="badge ${conf}">${esc(s.rating)}${s.rc ? " · " + s.rc + " 条" : ""}</span>`
    : `<span class="badge ${conf}">暂无可靠评分</span>`;
  return `<div class="card">
    <div class="hd"><div><b>${esc(s.zh)}</b><div class="ko">${esc(s.ko)} · ${esc(s.cat)}</div></div>${rating}</div>
    <div class="meta">${esc(s.area)} · ${esc(s.hours || "")}</div>
    <div class="why">${esc(s.why)}</div>
    <div class="tip">${esc(s.tip)}</div>
    <div class="meta">${esc(s.price || "")}${s.addr ? " · " + esc(s.addr) : ""}</div>
    <div class="acts">
      <a target="_blank" rel="noopener" href="${naverLink(s.ko)}">Naver 照片/评价</a>
      <a target="_blank" rel="noopener" href="${gmapLink(s.lat, s.lon)}">Google</a>
      <a target="_blank" rel="noopener" href="${kakaoLink(s.ko)}">Kakao</a>
      ${s.src ? `<a target="_blank" rel="noopener" href="${s.src}">来源</a>` : ""}
    </div>
  </div>`;
}

function renderShops() {
  const order = ["济州", "釜山", "首尔"];
  const byCity = {};
  Object.entries(TRIP.shops).forEach(([id, s]) => (byCity[s.city] = byCity[s.city] || []).push(s));
  document.getElementById("shopWrap").innerHTML = order.map(city => {
    const list = byCity[city] || [];
    if (!list.length) return "";
    return `<div class="cityblock"><h3>${city} · ${list.length} 家</h3><div class="cards">${list.map(shopCard).join("")}</div></div>`;
  }).join("");
}

/* ---------- open questions ---------- */
function renderQuestions() {
  document.getElementById("askWrap").innerHTML = `<div class="checks">` +
    TRIP.openQuestions.map((x, i) => `<div class="check"><b>${i + 1}. ${esc(x.q)}</b><span>${esc(x.a)}</span></div>`).join("") + `</div>`;
}

/* ---------- checklist ---------- */
const CHECKS = [
  { t: "T-money / 气候同行卡", d: "便利店买，济州公交和首尔地铁通用；气候同行卡在首尔更划算。" },
  { t: "KTX 车票", d: "12/25 釜山→首尔，圣诞假期热门班次会满，提前在 KORAIL 买。" },
  { t: "天空胶囊", d: "想坐就官网提前订 16:00–17:00；不坐省 3 万韩元。" },
  { t: "平安夜订位", d: "万冰高不用订；想吃母牛排骨要 CatchTable 订。" },
  { t: "护照 + 韩国签证", d: "出发前确认签证有效期和 K-ETA 是否需要。" },
  { t: "转换插头", d: "韩国 220V 圆头两脚，带一个万能转换头。" },
  { t: "暖宝宝", d: "首尔 12 月 -5°C 上下，景福宫和清溪川晚上站得久。" },
  { t: "AREX 时间", d: "12/27 孔德 09:10 出发，普通车约 55 分钟到 T1。" }
];
function renderChecks() {
  document.getElementById("checkWrap").innerHTML = `<div class="checks">` +
    CHECKS.map(c => `<div class="check"><b>${esc(c.t)}</b><span>${esc(c.d)}</span></div>`).join("") + `</div>`;
}

/* ---------- where sheet ---------- */
function openSheet(preset) {
  const sheet = document.getElementById("sheet");
  const body = document.getElementById("sheetBody");
  const day = TRIP.days.find(d => d.id === activeId) || TRIP.days[0];
  const candidates = day.stops.map((s, i) => ({ s, i }));
  body.innerHTML = `<div class="pick" id="pickList">${candidates.map(({ s, i }) =>
    `<button data-day="${day.id}" data-i="${i}"><b>${i + 1}. ${esc(s.title)}</b><small>${esc(s.time)} · ${esc(s.sub || "")}</small></button>`).join("")}
  </div><div class="near" id="nearWrap"></div>`;
  body.querySelectorAll("#pickList button").forEach(b => b.addEventListener("click", () => {
    const d = TRIP.days.find(x => x.id === b.dataset.day);
    currentStop = d.stops[+b.dataset.i];
    showNear(d, +b.dataset.i);
  }));
  sheet.hidden = false;
  if (preset) { const i = day.stops.indexOf(preset); if (i >= 0) showNear(day, i); }
}

function showNear(day, idx) {
  const here = day.stops[idx];
  const rest = day.stops.slice(idx + 1);
  const list = rest.map(s => {
    const li = legInfo(here, s);
    return { s, li, arrive: addMin(here.time, dwell(here) + li.min) };
  }).sort((a, b) => a.li.min - b.li.min).slice(0, 5);
  const wrap = document.getElementById("nearWrap");
  wrap.innerHTML = `<h4>从「${esc(here.title)}」出发 · 剩下最近 5 个</h4>` +
    (list.length ? list.map(x => `<div class="row"><div><b>${esc(x.s.title)}</b>
      <small>${x.li.mode} 约 ${x.li.min} 分钟 · ${x.li.cost ? "约 " + x.li.cost.toLocaleString() + " 韩元" : "免费"} · 预计 ${x.arrive} 到</small></div>
      <button class="go" data-i="${day.stops.indexOf(x.s)}">设为下一站</button></div>`).join("")
      : `<div class="empty">今天这一站后面没有别的点了。</div>`) +
    `<p style="font-size:12px;color:#6f675a;margin-top:10px">点「设为下一站」会把它提到当前位置之后，后面各站时间顺延。时间按直线距离 × 1.32 的系数估，地铁/打车取平均速度，不含等车和排队，仅供参考；营业时间请以店里为准。</p>`;
  wrap.querySelectorAll(".go").forEach(b => b.addEventListener("click", () => replan(day, idx, +b.dataset.i)));
}

function replan(day, fromIdx, nextIdx) {
  const here = day.stops[fromIdx];
  const chosen = day.stops[nextIdx];
  const rest = day.stops.slice(fromIdx + 1).filter(s => s !== chosen);
  const seq = chosen && chosen !== here ? [chosen, ...rest] : rest;
  let t = addMin(here.time, dwell(here));
  let prev = here;
  seq.forEach(s => { t = addMin(t, legInfo(prev, s).min + dwell(s)); s.time = t; prev = s; });
  day.stops = day.stops.slice(0, fromIdx + 1).concat(seq);
  document.getElementById("sheet").hidden = true;
  renderPanel(day);
  drawDay(day);
}

/* ---------- print ---------- */
function renderPrint() {
  const dayList = TRIP.days.map(d => `<div class="p-row"><b>${esc(d.date)} ${esc(d.weekday)}</b><span>${esc(d.title)}</span></div>`).join("");
  const cover = `<div class="p-day p-cover">
    <div style="font-size:8pt;letter-spacing:.24em;color:#888">JEJU · BUSAN · SEOUL</div>
    <h2 style="font-size:24pt;margin-top:2mm">济州 · 釜山 · 首尔</h2>
    <p class="p-sum">2026 圣诞跨城 7 日 · 12.21 — 12.27 · 济州 1 晚 · 釜山 3 晚 · 首尔 2 晚</p>
    <img class="p-map" src="assets/map-overview.png">
    <div class="p-kv"><span>CAN → CJU　12/21 05:55–10:05</span><span>CJU → PUS　12/22 11:30</span><span>PUS → SEOUL　12/25 KTX</span><span>ICN → WUH　12/27 13:30</span></div>
    <div class="p-list">${dayList}</div>
  </div>`;
  const days = TRIP.days.map(d => `<div class="p-day">
    <h2>${esc(d.date)} ${esc(d.weekday)} · ${esc(d.city)} · ${esc(d.title)}</h2>
    <p class="p-sum">${esc(d.summary)}</p>
    <img class="p-map" src="${PRINT_MAP[d.id]}">
    <ul class="p-tl">${d.stops.map((s, i) => { const c = (typeof COSTS !== "undefined" && COSTS[d.id] && COSTS[d.id][i]) || 0; return `<li><span>${esc(s.time)}</span><div><b>${esc(s.title)}${c ? "　₩" + c.toLocaleString("en-US") : ""}</b>${s.sub ? `<br><small>${esc(s.sub)}</small>` : ""}</div></li>`; }).join("")}</ul>
    ${d.notes.length ? `<p class="p-sum" style="margin-top:1.5mm">注意：${d.notes.map(esc).join("；")}</p>` : ""}
  </div>`);
  const shops = Object.values(TRIP.shops).map(s => `<div class="p-shop"><b>${esc(s.zh)}</b> ${esc(s.ko)} · ${esc(s.cat)}<br>
    <small>${esc(s.rating)}${s.rc ? "（" + s.rc + " 条）" : ""} · ${esc(s.price || "")} · ${esc(s.hours || "")}<br>${esc(s.why)}</small></div>`).join("");
  const appendix = `<div class="p-day"><h2>店铺清单</h2>
    <p class="p-sum">评分后的数字是评价条数；「—」表示没查到可靠评分。地址为韩文原文，可直接复制到 Naver Map 搜索。</p>
    <div class="p-grid">${shops}</div></div>`;
  const br = '<div class="p-pagebreak"></div>';
  document.getElementById("printAll").innerHTML = cover + br + days.join(br) + br + appendix;
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initMap();
  renderNav(); renderShops(); renderQuestions(); renderChecks(); renderPrint();
  const hash = location.hash.replace("#", "");
  const dayId = TRIP.days.some(d => d.id === hash) ? hash : "all";
  select(dayId);
  setTimeout(() => map.invalidateSize(), 120);
  setTimeout(() => map.invalidateSize(), 800);
  window.addEventListener("resize", () => map.invalidateSize());
  const params = new URLSearchParams(location.search);
  if (params.has("pick")) {
    const d = TRIP.days.find(x => x.id === dayId) || TRIP.days[0];
    const i = Math.min(d.stops.length - 1, Math.max(0, +params.get("pick") || 0));
    setTimeout(() => openSheet(d.stops[i]), 350);
    if (params.has("auto")) setTimeout(() => document.querySelector("#nearWrap .go")?.click(), 900);
  } else if (params.has("sheet")) setTimeout(() => openSheet(), 300);
  if (params.has("ask")) setTimeout(() => document.getElementById("askSec").scrollIntoView(), 500);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
  document.getElementById("whereBtn").addEventListener("click", () => openSheet(currentStop));
  document.getElementById("sheetClose").addEventListener("click", () => document.getElementById("sheet").hidden = true);
  document.getElementById("sheet").addEventListener("click", e => { if (e.target.id === "sheet") e.target.hidden = true; });
});
