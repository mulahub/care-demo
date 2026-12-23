import { staticApi } from './static-api.js';
// AnLành Care v2.0 — 5-Star Vietnamese Sanctuary Hospitality & Wellness PWA
// Real URL Routing · Photography-First Editorial UI · Contraindication Engine · Aman Preferences · Zalo Concierge

const STORAGE_OWNER = 'anlanh_owner_key';
const STORAGE_UI = 'anlanh_ui_prefs';
const STORAGE_DEMO = 'anlanh_demo_mode';
const STORAGE_TOKEN = 'anlanh_auth_token';
const STORAGE_TOPICS = 'anlanh_feed_topics';

const CENTER_IMAGES = {
  ctr_thao_moc: './images/center-thao-moc.jpg',
  ctr_an_khang: './images/center-an-khang.jpg',
  ctr_sen_viet: './images/center-sen-viet.jpg',
  ctr_me_be: './images/center-me-be.jpg',
};

const ICON = {
  search: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  user: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20c0-3.8 3.1-6 7-6s7 2.2 7 6"/></svg>`,
  users: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c2.8.3 5 2.2 5 4.8"/></svg>`,
  building: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/></svg>`,
  shield: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  check: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 4 4L19 7"/></svg>`,
  pin: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  clock: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  leaf: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  activity: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>`,
  sparkle: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>`,
  heart: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>`,
  alert: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  phone: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>`,
  chat: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  calendar: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
  arrowRight: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  back: `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
  wallet: `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M16 12h2"/></svg>`,
};

function catIcon(name = '') {
  if (name.includes('Phục hồi')) return ICON.activity;
  if (name.includes('Massage')) return ICON.sparkle;
  if (name.includes('Mẹ & Bé')) return ICON.heart;
  return ICON.leaf;
}

function centerImg(id) {
  return CENTER_IMAGES[id] || './images/center-thao-moc.jpg';
}

function getOwnerKey() {
  let k = localStorage.getItem(STORAGE_OWNER);
  if (!k) {
    k = 'guest_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    localStorage.setItem(STORAGE_OWNER, k);
  }
  return k;
}

const state = {
  ownerKey: getOwnerKey(),
  authToken: localStorage.getItem(STORAGE_TOKEN) || '',
  user: null,
  authTab: 'login',
  feed: { topics: [], selected_topics: JSON.parse(localStorage.getItem(STORAGE_TOPICS) || '[]'), articles: [] },
  openArticleId: '',
  ktvBookings: [],
  ambassador: null,
  adminOverview: null,
  demoMode: localStorage.getItem(STORAGE_DEMO) === '1',
  ui: Object.assign({ theme: 'an-nhien', mode: 'auto', template: 'an-lanh', fontSize: '1', notifEnabled: false }, JSON.parse(localStorage.getItem(STORAGE_UI) || '{}')),
  bootstrap: null,
  bookings: [],
  progress: { checkins: [], demo: null },
  slotsData: null,
  draft: {
    for_who: 'self',
    for_label: 'Bản thân',
    search: '',
    category: '',
    need: '',
    center_id: '',
    service_id: '',
    slot_date: '',
    slot_time: '',
    guest_name: '',
    guest_phone: '',
    guest_note: '',
    pressure: 'Vừa',
    room_temp: 'Ấm nhẹ',
    scent: 'Ít mùi / thảo mộc Việt',
    consent_accepted: false,
  },
  selectedPain: 3,
  painForWho: 'self',
  painNote: '',
  hpTarget: 'self',
  lastCreatedBooking: null,
};

const appEl = document.getElementById('app');
const toastEl = document.getElementById('toast');
const demoBannerEl = document.getElementById('demoBanner');
const offlineBannerEl = document.getElementById('offlineBanner');

function esc(v) {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function vnd(n) {
  return `${new Intl.NumberFormat('vi-VN').format(Number(n) || 0)}đ`;
}

let toastTimer = null;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3200);
}

function resolveColorMode(pref) {
  if (pref === 'dark' || pref === 'light') return pref;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function notifStatusText() {
  if (!('Notification' in window)) return 'Trình duyệt này chưa hỗ trợ (trên iPhone hãy thêm app ra màn hình chính trước).';
  if (Notification.permission === 'denied') return 'Bạn đã chặn thông báo trong cài đặt trình duyệt.';
  if (Notification.permission === 'granted' && state.ui.notifEnabled) return 'Đang bật — sẵn sàng nhắc trước giờ hẹn.';
  return 'Đang tắt — chỉ xin quyền khi bạn chủ động bấm bật.';
}

function applyUiPrefs() {
  const root = document.documentElement;
  const safeTheme = state.ui.theme === 'toi' ? 'an-nhien' : (state.ui.theme || 'an-nhien');
  if (state.ui.theme === 'toi') { state.ui.theme = 'an-nhien'; state.ui.mode = 'dark'; }
  root.setAttribute('data-theme', safeTheme);
  root.setAttribute('data-mode', resolveColorMode(state.ui.mode));
  root.setAttribute('data-template', state.ui.template);
  root.setAttribute('data-font-size', String(state.ui.fontSize));
  localStorage.setItem(STORAGE_UI, JSON.stringify(state.ui));
  demoBannerEl.hidden = !state.demoMode;
  document.body.classList.toggle('demo-active', state.demoMode);
}

async function api(path, options = {}) {
  const headers = Object.assign({ 'x-anlanh-owner': state.ownerKey }, options.headers || {});
  if (state.authToken) headers.authorization = `Bearer ${state.authToken}`;
  return staticApi(path, { ...options, headers });
}

async function loadAuthMe() {
  if (!state.authToken) { state.user = null; return; }
  try {
    const res = await api('/api/auth/me');
    state.user = res.user;
    if (res.user?.interests?.length) {
      state.feed.selected_topics = res.user.interests;
      localStorage.setItem(STORAGE_TOPICS, JSON.stringify(res.user.interests));
    }
  } catch {
    state.authToken = '';
    state.user = null;
    localStorage.removeItem(STORAGE_TOKEN);
  }
}

async function loadFeed() {
  const q = state.feed.selected_topics?.length ? `?topics=${encodeURIComponent(state.feed.selected_topics.join(','))}` : '';
  const res = await api(`/api/feed${q}`);
  state.feed = { topics: res.topics || [], selected_topics: res.selected_topics || state.feed.selected_topics, articles: res.articles || [] };
}

function getProfile(targetType) {
  const list = state.bootstrap?.health_profiles || [];
  return list.find((p) => p.target_type === targetType) || null;
}

function evalContra(service, targetType) {
  const hp = getProfile(targetType);
  if (!hp || !hp.conditions?.length || !service) return [];
  const condMap = Object.fromEntries((state.bootstrap?.conditions || []).map((c) => [c.code, c]));
  const contraSet = new Set(service.contraindication_codes || []);
  return hp.conditions.filter((c) => contraSet.has(c) && condMap[c]).map((c) => condMap[c]);
}

function statusLabel(st) {
  return ({
    PENDING_CONFIRM: 'Chờ cơ sở xác nhận',
    CONFIRMED: 'Đã xác nhận',
    CHECKED_IN: 'Đang chăm sóc',
    COMPLETED: 'Đã hoàn tất',
    STOPPED_UNSAFE: 'Đã dừng vì an toàn',
    RESCHEDULE_REQUESTED: 'Đang xin đổi giờ',
    CANCELLED_BY_GUEST: 'Bạn đã huỷ',
    CANCELLED_BY_CENTER: 'Cơ sở đã huỷ',
  })[st] || st;
}

function buildIcs(booking) {
  const dt = booking.slot_date.replace(/-/g, '');
  const [hh, mm] = booking.slot_time.split(':').map(Number);
  const startStr = `${dt}T${String(hh).padStart(2, '0')}${String(mm).padStart(2, '0')}00`;
  const endHour = hh + Math.max(1, Math.ceil((booking.duration_min || 60) / 60));
  const endStr = `${dt}T${String(endHour).padStart(2, '0')}${String(mm).padStart(2, '0')}00`;
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AnLanh Care//VN', 'BEGIN:VEVENT',
    `UID:${booking.code}@anlanh.care`, `DTSTART:${startStr}`, `DTEND:${endStr}`,
    `SUMMARY:AnLành Care — ${booking.service_name}`,
    `LOCATION:${booking.center_name}, ${booking.center_address || ''}`,
    `DESCRIPTION:Mã hẹn ${booking.code} · Thanh toán tại cơ sở · Gọi cơ sở: ${booking.center_phone || ''}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

function buildShareMessage(b) {
  return [
    `Lịch chăm sóc AnLành Care · Mã ${b.code}`,
    `Dịch vụ: ${b.service_name}`,
    `Cơ sở: ${b.center_name}`,
    `Địa chỉ: ${b.center_address || ''}, ${b.center_ward || ''}, ${b.center_province || ''}`,
    `Thời gian: ${b.slot_time} ngày ${b.slot_date} (${b.for_who === 'family' ? `Cho người nhà: ${b.for_label}` : 'Cho bản thân'})`,
    `Chi phí dự kiến: ${vnd(b.price_vnd)} (thanh toán trực tiếp tại cơ sở)`,
    `Gọi/Zalo cơ sở: ${b.center_phone || ''}`,
  ].join('\n');
}

function updateActiveNav(pathname) {
  let tab = 'home';
  if (pathname.startsWith('/dat-lich') || pathname.startsWith('/co-so/')) tab = 'book';
  else if (pathname.startsWith('/lich-hen')) tab = 'appointments';
  else if (pathname.startsWith('/tien-trien') || pathname.startsWith('/bao-cao')) tab = 'progress';
  else if (pathname.startsWith('/toi') || pathname.startsWith('/ho-so-suc-khoe') || pathname.startsWith('/quyen-rieng-tu') || pathname.startsWith('/ho-tro') || pathname.startsWith('/tai-khoan') || pathname.startsWith('/doi-pin') || pathname.startsWith('/tin-tuc') || pathname.startsWith('/ktv') || pathname.startsWith('/dai-su') || pathname.startsWith('/quan-tri')) tab = 'me';
  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-tab') === tab);
  });
}

function currentRoute() {
  const h = location.hash || '';
  if (h.startsWith('#/')) return h.slice(1);
  return '/';
}
function navigate(path) {
  const target = '#' + (path.startsWith('/') ? path : '/' + path);
  if (location.hash !== target) location.hash = target;
  else render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function loadBootstrap() {
  state.bootstrap = await api('/api/bootstrap');
  if (!state.draft.slot_date && state.bootstrap.dates?.length) {
    state.draft.slot_date = state.bootstrap.dates[0].date;
  }
}

async function loadBookings() {
  const res = await api('/api/bookings');
  state.bookings = res.bookings || [];
}

async function loadProgress() {
  const res = await api(`/api/progress?demo=${state.demoMode ? '1' : '0'}`);
  state.progress = { checkins: res.checkins || [], demo: res.demo || null };
}

async function loadSlots() {
  if (!state.draft.center_id || !state.draft.slot_date) { state.slotsData = null; return; }
  state.slotsData = await api(`/api/slots?center_id=${encodeURIComponent(state.draft.center_id)}&date=${encodeURIComponent(state.draft.slot_date)}`);
}

/* ==================== VIEWS ==================== */

function viewHome() {
  const { centers, services, quick_needs } = state.bootstrap;
  const q = state.draft.search.trim().toLowerCase();
  const cat = state.draft.category;
  const need = state.draft.need;
  const filteredCenters = centers.filter((c) => {
    if (cat && c.category_main !== cat) return false;
    const ctrServices = services.filter((s) => s.center_id === c.id);
    if (need && !ctrServices.some((s) => (s.tags || []).includes(need))) return false;
    if (q) {
      const hitCenter = `${c.name} ${c.province} ${c.ward} ${c.summary}`.toLowerCase().includes(q);
      const hitService = ctrServices.some((s) => s.name.toLowerCase().includes(q));
      if (!hitCenter && !hitService) return false;
    }
    return true;
  });

  const categories = [...new Set(centers.map((c) => c.category_main))];
  const hpReady = !!(getProfile('self') || getProfile('family'));

  return `
    <section class="hero">
      <div class="hero-tag"><span class="hero-dot"></span> AN TÂM CHỌN · AN NHIÊN SỐNG</div>
      <h1>Hôm nay, bạn muốn chăm <span class="em-gold">ai?</span></h1>
      <p>Không gian dưỡng sinh và phục hồi đã chọn lọc. Ghi nhớ sẵn lực tay, nhiệt độ phòng và lưu ý sức khoẻ để mỗi buổi đi đều nhẹ nhàng.</p>
      <div class="hero-toggle" role="group" aria-label="Đặt cho ai">
        <button type="button" class="${state.draft.for_who === 'self' ? 'active' : ''}" data-action="set-who" data-who="self">${ICON.user}<span>Cho tôi</span></button>
        <button type="button" class="${state.draft.for_who === 'family' ? 'active' : ''}" data-action="set-who" data-who="family">${ICON.users}<span>Cho người nhà</span></button>
      </div>
      <form class="hero-search" data-form="home-search">
        <div class="hero-search-input-wrap">
          ${ICON.search}
          <input type="search" name="q" value="${esc(state.draft.search)}" placeholder="Tìm dịch vụ, khu vực..." aria-label="Tìm dịch vụ hoặc cơ sở" />
        </div>
        <button type="submit">Tìm nơi hợp</button>
      </form>
    </section>

    <section class="mode-tiles">
      <button type="button" class="mode-tile is-primary" data-nav="/dat-lich">
        <span class="tile-icon">${ICON.building}</span>
        <span>
          <strong>Tại trung tâm</strong>
          <span class="mode-tile-sub">${centers.length} cơ sở mẫu · đặt trong 1 phút</span>
        </span>
      </button>
      <button type="button" class="mode-tile" data-nav="/ho-so-suc-khoe">
        <span class="tile-icon gold">${ICON.shield}</span>
        <span>
          <strong>${hpReady ? 'Đã có lưu ý an toàn' : 'Hồ sơ sức khoẻ'}</strong>
          <span class="mode-tile-sub">${hpReady ? 'Tự nhắc khi chọn dịch vụ' : 'Ghi 1 lần, KTV nhớ mãi'}</span>
        </span>
      </button>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Chọn theo <span class="em-gold">nhóm dịch vụ</span></h2>
        ${(cat || need) ? `<button type="button" class="btn btn-ghost btn-sm" data-action="filter-reset">Xem tất cả</button>` : ''}
      </div>
      <div class="cat-grid">
        ${categories.map((c) => {
    const cnt = services.filter((s) => s.category === c || centers.find((x) => x.id === s.center_id)?.category_main === c).length;
    return `
            <button type="button" class="cat-card ${cat === c ? 'active' : ''}" data-action="filter-cat" data-cat="${esc(c)}">
              <span class="cat-ico">${catIcon(c)}</span>
              <span>
                <div class="cat-name">${esc(c)}</div>
                <div class="cat-count">${cnt} dịch vụ</div>
              </span>
            </button>
          `;
  }).join('')}
      </div>
      <div class="chips" style="margin-top:12px;">
        ${quick_needs.map((n) => `<button type="button" class="chip ${need === n.code ? 'active' : ''}" data-action="filter-need" data-need="${esc(n.code)}">${esc(n.label)}</button>`).join('')}
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Không gian <span class="em-gold">chọn lọc</span> (${filteredCenters.length})</h2>
        <span class="badge badge-gold">Dữ liệu mẫu minh họa</span>
      </div>
      ${filteredCenters.length === 0
      ? `<div class="card"><p class="muted">Chưa tìm thấy cơ sở khớp từ khoá này.</p><button class="btn btn-secondary" data-action="filter-reset">Xem lại tất cả cơ sở</button></div>`
      : `<div class="grid-2">${filteredCenters.map((c) => {
        const count = services.filter((s) => s.center_id === c.id).length;
        return `
              <article class="center-card">
                <a href="/co-so/${esc(c.slug)}" class="center-media" data-nav="/co-so/${esc(c.slug)}">
                  <img src="${centerImg(c.id)}" alt="${esc(c.name)}" />
                  <span class="media-badge-left">${ICON.check}<span>Đã xác minh</span></span>
                  <span class="media-badge-right">${ICON.pin}<span>${esc(c.province)}</span></span>
                  <span class="media-bottom">${ICON.clock}<span>${esc(c.open_time)} – ${esc(c.close_time)} · ${count} dịch vụ</span></span>
                </a>
                <div class="center-body">
                  <h3>${esc(c.name)}</h3>
                  <p class="center-desc">${esc(c.summary)}</p>
                  <div class="center-fit"><strong>Hợp với:</strong> ${esc(c.best_for)}</div>
                  <div class="center-foot">
                    <div>
                      <span class="center-price-lbl">Chi phí từ</span>
                      <div class="center-price">${vnd(c.price_from_vnd)}</div>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm" data-nav="/co-so/${esc(c.slug)}">Xem &amp; đặt lịch ${ICON.arrowRight}</button>
                  </div>
                </div>
              </article>
            `;
      }).join('')}</div>`}
    </section>

    <section class="section">
      <div class="editorial-promo">
        <div class="editorial-promo-media">
          <img src="./images/selfcare-ritual.jpg" alt="Thư giãn mỗi ngày với trà thảo mộc" />
        </div>
        <div class="editorial-promo-body">
          <div class="eyebrow">CẨM NANG &amp; TIN TỨC CHỌN LỌC</div>
          <h2>Gợi ý hợp với <span class="em-gold">bạn</span></h2>
          <p class="small muted" style="margin:0;">Chọn chủ đề bạn quan tâm (cổ vai gáy, ngủ ngon, chăm bố mẹ, dinh dưỡng nhẹ...) để đọc bài phù hợp và gửi Zalo cho gia đình.</p>
          <div class="row" style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-sm" data-nav="/tin-tuc">Đọc tin phù hợp ${ICON.arrowRight}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-nav="/cham-minh">Bài tập ngắn</button>
          </div>
        </div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Cam kết dịch vụ">
      <div class="trust-item">${ICON.wallet}<strong>Thanh toán tại cơ sở</strong><span>Không thu tiền trước</span></div>
      <div class="trust-item">${ICON.shield}<strong>Cảnh báo an toàn</strong><span>Nhớ bệnh nền người nhà</span></div>
      <div class="trust-item">${ICON.chat}<strong>Hỗ trợ người thật</strong><span>Gọi / Zalo 1 chạm</span></div>
    </section>
  `;
}

function viewCenterDetail(slug) {
  const center = state.bootstrap.centers.find((c) => c.slug === slug);
  if (!center) {
    return `<div class="card"><h2>Không tìm thấy cơ sở</h2><button class="btn btn-primary" data-nav="/">Về trang chủ</button></div>`;
  }
  const services = state.bootstrap.services.filter((s) => s.center_id === center.id);
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/">${ICON.back}<span>Quay lại Trang chủ</span></button></div>

      <div class="detail-hero">
        <img src="${centerImg(center.id)}" alt="${esc(center.name)}" />
        <span class="media-badge-left">${ICON.check}<span>${esc(center.verified_label)}</span></span>
        <span class="media-badge-right">${ICON.clock}<span>${esc(center.open_time)} – ${esc(center.close_time)}</span></span>
        <div class="detail-hero-caption">
          <h1>${esc(center.name)}</h1>
          <p>${esc(center.address)}, ${esc(center.ward)}, ${esc(center.province)}</p>
        </div>
      </div>

      <section class="card stack">
        <p style="margin:0;">${esc(center.summary)}</p>
        <div class="card-soft stack" style="gap:6px;">
          <div class="small"><strong>Phù hợp nhất cho:</strong> ${esc(center.best_for)}</div>
          <div class="small"><strong>Cần lưu ý:</strong> ${esc(center.cautions)}</div>
          <div class="small"><strong>Thanh toán &amp; đổi giờ:</strong> ${esc(state.bootstrap.org.policy_summary)}</div>
        </div>
        <div class="row">
          <a class="btn btn-secondary" href="tel:${esc(center.phone.replace(/\s/g, ''))}">${ICON.phone}<span>Gọi cơ sở: ${esc(center.phone)}</span></a>
          <a class="btn btn-ghost" href="${esc(center.zalo_url)}" target="_blank" rel="noopener">${ICON.chat}<span>Nhắn Zalo</span></a>
          <a class="btn btn-ghost" href="${esc(center.map_url)}" target="_blank" rel="noopener">${ICON.pin}<span>Chỉ đường</span></a>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Chọn dịch vụ <span class="em-gold">phù hợp</span></h2></div>
        <div class="stack">
          ${services.map((s) => {
    const warns = evalContra(s, state.draft.for_who);
    return `
              <div class="service-item">
                <div class="row-between">
                  <div>
                    <h3>${esc(s.name)}</h3>
                    <div class="small subtle">${s.duration_min} phút · ${esc(s.category)}</div>
                  </div>
                  <strong class="tabular" style="color:var(--primary);font-size:1.1rem;">${vnd(s.price_vnd)}</strong>
                </div>
                ${warns.length ? `<div class="card-warn small">${ICON.alert}<div><strong>Lưu ý theo hồ sơ ${state.draft.for_who === 'family' ? 'người nhà' : 'của bạn'}:</strong> ${warns.map((w) => esc(w.label)).join(', ')} — ${esc(warns[0].warn)}</div></div>` : ''}
                <div class="service-foot">
                  <div class="small muted" style="flex:1;min-width:200px;">${esc(s.suitable_for)}</div>
                  <button type="button" class="btn btn-primary btn-sm" data-action="pick-service" data-center="${esc(center.id)}" data-service="${esc(s.id)}">Chọn giờ cho dịch vụ này ${ICON.arrowRight}</button>
                </div>
              </div>
            `;
  }).join('')}
        </div>
      </section>
    </div>
  `;
}

function viewBooking() {
  const { centers, services, dates } = state.bootstrap;
  const center = centers.find((c) => c.id === state.draft.center_id) || centers[0];
  if (center && state.draft.center_id !== center.id) state.draft.center_id = center.id;
  const ctrServices = services.filter((s) => s.center_id === center.id);
  const service = ctrServices.find((s) => s.id === state.draft.service_id) || ctrServices[0];
  if (service && state.draft.service_id !== service.id) state.draft.service_id = service.id;

  const warns = evalContra(service, state.draft.for_who);
  const slotList = state.slotsData?.slots || [];

  return `
    <div class="stack">
      <div class="row-between">
        <div>
          <div class="eyebrow">ĐẶT LỊCH NHANH · KHÔNG ÉP TẠO MẬT KHẨU</div>
          <h1>Đặt cho ai, <span class="em-gold">ở đâu?</span></h1>
        </div>
        <span class="badge badge-gold">Thanh toán tại cơ sở</span>
      </div>

      ${state.lastCreatedBooking ? renderConfirmationCard(state.lastCreatedBooking) : ''}

      <section class="card stack">
        <h2>1. Người được chăm sóc &amp; Cơ sở</h2>
        <div class="chips">
          <button type="button" class="chip ${state.draft.for_who === 'self' ? 'active' : ''}" data-action="book-who" data-who="self">Cho tôi</button>
          <button type="button" class="chip ${state.draft.for_who === 'family' ? 'active' : ''}" data-action="book-who" data-who="family">Cho người nhà</button>
        </div>
        ${state.draft.for_who === 'family' ? `
          <div class="field">
            <label for="forLabel">Đặt hộ cho ai?</label>
            <input id="forLabel" class="input" data-draft="for_label" value="${esc(state.draft.for_label)}" placeholder="Ví dụ: Mẹ, Bố, Ông nội" />
          </div>
        ` : ''}
        <div class="grid-2">
          <div class="field">
            <label for="centerSelect">Cơ sở</label>
            <select id="centerSelect" class="select" data-action="change-center">
              ${centers.map((c) => `<option value="${esc(c.id)}" ${c.id === center.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="serviceSelect">Dịch vụ</label>
            <select id="serviceSelect" class="select" data-action="change-service">
              ${ctrServices.map((s) => `<option value="${esc(s.id)}" ${s.id === service.id ? 'selected' : ''}>${esc(s.name)} · ${vnd(s.price_vnd)}</option>`).join('')}
            </select>
          </div>
        </div>
        ${warns.length ? `
          <div class="card-warn small">
            ${ICON.alert}
            <div>
              <strong>Cảnh báo an toàn từ Hồ sơ sức khoẻ:</strong>
              <ul style="margin:6px 0 0 18px;padding:0;">
                ${warns.map((w) => `<li><strong>${esc(w.label)}:</strong> ${esc(w.warn)}</li>`).join('')}
              </ul>
            </div>
          </div>
        ` : ''}
      </section>

      <section class="card stack">
        <div class="row-between">
          <h2>2. Chọn ngày &amp; giờ trống</h2>
          ${state.slotsData?.next_available ? `<span class="badge">Trống gần nhất: ${esc(state.slotsData.next_available)}</span>` : ''}
        </div>
        <div class="date-strip">
          ${dates.map((d) => `
            <button type="button" class="date-pill ${state.draft.slot_date === d.date ? 'active' : ''}" data-action="pick-date" data-date="${esc(d.date)}">
              <strong>${esc(d.day_label)}</strong>
              <span>${esc(d.short_date)}</span>
            </button>
          `).join('')}
        </div>
        <div class="slot-grid">
          ${slotList.map((sl) => `
            <button type="button"
              class="slot-btn ${sl.status} ${state.draft.slot_time === sl.time && sl.status === 'available' ? 'active' : ''}"
              ${sl.status !== 'available' ? 'disabled' : ''}
              data-action="pick-slot" data-time="${esc(sl.time)}">
              <span>${esc(sl.time)}</span>
              <small>${esc(sl.reason)}</small>
            </button>
          `).join('')}
        </div>
      </section>

      <form class="card stack" data-form="submit-booking">
        <h2>3. Thông tin &amp; Sở thích cá nhân</h2>
        <p class="small muted" style="margin:0;">Chỉ cần Tên &amp; Số điện thoại để cơ sở xác nhận. Ghi thêm sở thích để kỹ thuật viên phục vụ đúng ý ngay từ phút đầu.</p>
        <div class="grid-2">
          <div class="field">
            <label for="guestName">Họ và tên người đặt *</label>
            <input id="guestName" class="input" required data-draft="guest_name" value="${esc(state.draft.guest_name)}" placeholder="Ví dụ: Nguyễn Minh Anh" />
          </div>
          <div class="field">
            <label for="guestPhone">Số điện thoại liên hệ *</label>
            <input id="guestPhone" class="input" type="tel" required data-draft="guest_phone" value="${esc(state.draft.guest_phone)}" placeholder="Ví dụ: 0901234567" />
          </div>
        </div>
        <div class="grid-3">
          <div class="field">
            <label for="prefPressure">Lực tay ưa thích</label>
            <select id="prefPressure" class="select" data-draft="pressure">
              ${['Rất nhẹ', 'Nhẹ', 'Vừa', 'Đầm tay'].map((x) => `<option ${state.draft.pressure === x ? 'selected' : ''}>${x}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="prefTemp">Nhiệt độ phòng</label>
            <select id="prefTemp" class="select" data-draft="room_temp">
              ${['Mát dịu', 'Ấm nhẹ', 'Không xông nóng'].map((x) => `<option ${state.draft.room_temp === x ? 'selected' : ''}>${x}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="prefScent">Mùi hương</label>
            <select id="prefScent" class="select" data-draft="scent">
              ${['Không mùi', 'Ít mùi / thảo mộc Việt', 'Sả chanh dịu', 'Oải hương nhẹ'].map((x) => `<option ${state.draft.scent === x ? 'selected' : ''}>${x}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="guestNote">Ghi chú thêm cho kỹ thuật viên (tùy chọn)</label>
          <textarea id="guestNote" class="textarea" data-draft="guest_note" placeholder="Ví dụ: Mẹ đi lại chậm, ưu tiên phòng tầng trệt; đau nhiều vai phải...">${esc(state.draft.guest_note)}</textarea>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" required ${state.draft.consent_accepted ? 'checked' : ''} data-draft-check="consent_accepted" />
          <span class="small">Tôi đồng ý để AnLành Care lưu tên, số điện thoại và lưu ý đã điền nhằm xác nhận lịch hẹn này. Có thể xem hoặc xoá bất kỳ lúc nào ở mục Quyền riêng tư.</span>
        </label>
        <div class="card-soft row-between">
          <div>
            <div class="small muted">${esc(service.name)} · ${service.duration_min} phút</div>
            <strong class="tabular" style="font-size:1.25rem;color:var(--primary);">${vnd(service.price_vnd)}</strong>
            <div class="small subtle">Thanh toán tại cơ sở · Đổi/huỷ miễn phí trước 2 tiếng</div>
          </div>
          <button type="submit" class="btn btn-primary" ${!state.draft.slot_time ? 'disabled' : ''}>
            ${state.draft.slot_time ? `Xác nhận lịch ${state.draft.slot_time}` : 'Chọn giờ ở bước 2'}
          </button>
        </div>
      </form>
    </div>
  `;
}

function renderConfirmationCard(b) {
  return `
    <section class="card-ok stack">
      <div class="row-between">
        <span class="badge">${ICON.check}<span>Đã gửi yêu cầu hẹn</span></span>
        <strong class="tabular">Mã: ${esc(b.code)}</strong>
      </div>
      <h2>${esc(b.service_name)} · ${esc(b.slot_time)} ngày ${esc(b.slot_date)}</h2>
      <p class="small" style="margin:0;">${esc(b.center_name)} · ${esc(b.center_address || '')}</p>
      <div class="timeline small">
        <div class="timeline-step done"><strong>Đã gửi yêu cầu</strong> (${esc(b.code)})</div>
        <div class="timeline-step">Cơ sở gọi/nhắn Zalo xác nhận (${esc(b.center_phone)})</div>
        <div class="timeline-step">Ghi nhớ sở thích: ${esc(b.preferences_snapshot?.pressure || 'Vừa')} · ${esc(b.preferences_snapshot?.room_temp || 'Ấm nhẹ')}</div>
        <div class="timeline-step">Thanh toán ${vnd(b.price_vnd)} trực tiếp tại cơ sở</div>
      </div>
      <div class="row">
        <button type="button" class="btn btn-primary btn-sm" data-action="copy-zalo" data-code="${esc(b.code)}">${ICON.chat}<span>Sao chép gửi Zalo người nhà</span></button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="download-ics" data-code="${esc(b.code)}">${ICON.calendar}<span>Lưu lịch (.ics)</span></button>
        <a class="btn btn-ghost btn-sm" href="tel:${esc((b.center_phone || '').replace(/\s/g, ''))}">${ICON.phone}<span>Gọi cơ sở</span></a>
      </div>
    </section>
  `;
}

function viewAppointments() {
  return `
    <div class="stack">
      <div class="row-between">
        <div>
          <div class="eyebrow">LỊCH HẸN CỦA BẠN</div>
          <h1>Theo dõi <span class="em-gold">buổi hẹn</span></h1>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-nav="/dat-lich">Đặt buổi mới</button>
      </div>
      ${state.bookings.length === 0
      ? `<div class="card stack">
            <h3>Bạn chưa có lịch hẹn nào</h3>
            <p class="small muted" style="margin:0;">Lịch hẹn thật của bạn sẽ hiện ngay tại đây sau khi đặt (mặc định không hiện lịch giả).</p>
            <div><button type="button" class="btn btn-primary" data-nav="/dat-lich">Đặt buổi đầu tiên ${ICON.arrowRight}</button></div>
          </div>`
      : state.bookings.map((b) => `
          <article class="card stack">
            <div class="row-between">
              <span class="badge">${esc(statusLabel(b.status))}</span>
              <span class="small subtle tabular">Mã: <strong>${esc(b.code)}</strong></span>
            </div>
            <h3>${esc(b.service_name)}</h3>
            <div class="small muted">${esc(b.center_name)} · ${esc(b.slot_time)} ngày ${esc(b.slot_date)} (${b.for_who === 'family' ? `Cho người nhà: ${esc(b.for_label)}` : 'Cho bản thân'})</div>
            <div class="small tabular"><strong>Chi phí:</strong> ${vnd(b.price_vnd)} · <strong>SĐT đặt:</strong> ${esc(b.guest_phone_masked)}</div>
            ${b.health_warnings?.length ? `<div class="card-warn small">${ICON.alert}<div><strong>Lưu ý an toàn đã gửi cơ sở:</strong> ${b.health_warnings.map((w) => esc(w.label)).join(', ')}</div></div>` : ''}
            <div class="row">
              <button type="button" class="btn btn-secondary btn-sm" data-action="copy-zalo" data-code="${esc(b.code)}">${ICON.chat}<span>Gửi Zalo</span></button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="download-ics" data-code="${esc(b.code)}">${ICON.calendar}<span>Lưu lịch (.ics)</span></button>
              <a class="btn btn-ghost btn-sm" href="tel:${esc((b.center_phone || '').replace(/\s/g, ''))}">${ICON.phone}<span>Gọi cơ sở</span></a>
              ${['PENDING_CONFIRM', 'CONFIRMED'].includes(b.status)
          ? `<button type="button" class="btn btn-danger btn-sm" data-action="cancel-booking" data-id="${esc(b.id)}">Huỷ lịch</button>`
          : ''}
            </div>
          </article>
        `).join('')}
    </div>
  `;
}

function viewProgress() {
  const real = state.progress.checkins || [];
  const demo = state.demoMode ? state.progress.demo : null;
  const shownList = real.length ? real : (demo ? demo.checkins : []);
  const isShowingDemo = !real.length && !!demo;

  return `
    <div class="stack">
      <div class="row-between">
        <div>
          <div class="eyebrow">THEO DÕI NHẸ NHÀNG · 5 GIÂY MỖI NGÀY</div>
          <h1>Tiến triển <span class="em-gold">sức khoẻ</span></h1>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-nav="/bao-cao">Báo cáo gửi bác sĩ</button>
      </div>

      <section class="card stack">
        <h2>Ghi nhanh mức đau / mỏi hôm nay</h2>
        <div class="chips">
          <button type="button" class="chip ${state.painForWho === 'self' ? 'active' : ''}" data-action="pain-who" data-who="self">Của tôi</button>
          <button type="button" class="chip ${state.painForWho === 'family' ? 'active' : ''}" data-action="pain-who" data-who="family">Người nhà</button>
        </div>
        <div class="pain-scale" role="group" aria-label="Chọn mức đau từ 0 đến 10">
          ${Array.from({ length: 11 }, (_, i) => `<button type="button" class="pain-btn ${state.selectedPain === i ? 'active' : ''}" data-action="pick-pain" data-score="${i}">${i}</button>`).join('')}
        </div>
        <div class="small muted">0 = rất dễ chịu · 10 = đau nhiều nhất. Đang chọn: <strong class="tabular">${state.selectedPain}/10</strong></div>
        <input class="input" data-draft-pain-note value="${esc(state.painNote)}" placeholder="Ghi chú ngắn (ví dụ: ngủ ngon hơn, bớt mỏi vai...)" />
        <div><button type="button" class="btn btn-primary" data-action="save-pain">Ghi lại hôm nay</button></div>
      </section>

      ${shownList.length === 0
      ? `<div class="card stack">
            <h3>Chưa có dữ liệu tiến triển thật</h3>
            <p class="small muted" style="margin:0;">Ứng dụng không tự hiện số liệu giả để bạn khỏi nhầm là của mình. Hãy ghi lần đầu ở ô phía trên, hoặc bật thử <strong>Dữ liệu minh họa</strong> trong mục <strong>Tôi</strong>.</p>
          </div>`
      : `<section class="card stack">
            <div class="row-between">
              <h3>${isShowingDemo ? esc(demo.person_label) : 'Lịch sử mức đau đã ghi'}</h3>
              ${isShowingDemo ? '<span class="badge badge-demo">DỮ LIỆU MINH HỌA</span>' : '<span class="badge">Dữ liệu thật của bạn</span>'}
            </div>
            ${isShowingDemo ? `<p class="small muted" style="margin:0;">${esc(demo.program_title)} · Nhóm gia đình: ${esc(demo.family_group.join(', '))}</p>` : ''}
            <div class="chart-bars">
              ${shownList.slice(-8).map((item) => {
        const h = Math.max(12, item.score * 10);
        const d = (item.recorded_at || '').slice(5, 10);
        return `<div class="chart-col"><span class="chart-val">${item.score}</span><div class="chart-bar" style="height:${h}px"></div><span class="chart-date">${esc(d)}</span></div>`;
      }).join('')}
            </div>
            <div class="stack">
              ${shownList.slice().reverse().slice(0, 5).map((item) => `
                <div class="card-soft row-between">
                  <div><strong class="tabular">${item.score}/10</strong> — <span class="small">${esc(item.note || 'Đã ghi nhận')}</span></div>
                  <span class="small subtle tabular">${esc((item.recorded_at || '').slice(0, 10))}</span>
                </div>
              `).join('')}
            </div>
            <p class="small subtle" style="margin:0;">Chỉ số tự ghi giúp bạn và gia đình dễ theo dõi, không thay thế chẩn đoán bác sĩ.</p>
          </section>`}
    </div>
  `;
}

function viewReport() {
  const real = state.progress.checkins || [];
  const demo = state.demoMode ? state.progress.demo : null;
  const rows = real.length ? real : (demo ? demo.checkins : []);
  const hp = getProfile('self') || getProfile('family');
  return `
    <div class="stack">
      <div class="row-between no-print">
        <button type="button" class="btn btn-ghost btn-sm" data-nav="/tien-trien">${ICON.back}<span>Quay lại Tiến triển</span></button>
        <button type="button" class="btn btn-primary btn-sm" data-action="print-report">In / Lưu PDF gửi bác sĩ</button>
      </div>
      <section class="card stack">
        <div class="row-between">
          <div>
            <div class="eyebrow">ANLÀNH CARE · TÓM TẮT THEO DÕI</div>
            <h1>Báo cáo <span class="em-gold">tiến triển</span></h1>
          </div>
          ${!real.length && demo ? '<span class="badge badge-demo">DỮ LIỆU MINH HỌA</span>' : ''}
        </div>
        <p class="small muted">Ngày xuất: ${new Date().toLocaleDateString('vi-VN')} · Thông tin tự ghi phục vụ trao đổi với bác sĩ hoặc kỹ thuật viên.</p>
        <div class="card-soft">
          <h3>Lưu ý sức khoẻ đã khai</h3>
          <p class="small" style="margin:6px 0 0;">${hp?.conditions?.length
      ? hp.conditions.map((c) => esc((state.bootstrap.conditions.find((x) => x.code === c) || {}).label || c)).join(', ')
      : 'Chưa khai bệnh nền trong hồ sơ.'}</p>
        </div>
        <div class="stack">
          <h3>Các lần ghi nhận mức đau (0–10)</h3>
          ${rows.length === 0
      ? '<p class="small muted">Chưa có bản ghi nào.</p>'
      : rows.map((r) => `<div class="row-between small" style="padding:8px 0;border-bottom:1px solid var(--border-subtle);"><span>${esc((r.recorded_at || '').slice(0, 10))} — ${esc(r.note || 'Đã ghi')}</span><strong class="tabular">${r.score}/10</strong></div>`).join('')}
        </div>
        <p class="small muted" style="margin:0;">Cảnh báo: Khi có dấu hiệu cấp cứu (đau ngực, khó thở, yếu liệt đột ngột...), vui lòng gọi <strong>115</strong> hoặc đến bệnh viện gần nhất.</p>
      </section>
    </div>
  `;
}

function viewSelfCare() {
  const lib = state.bootstrap.self_care_library || [];
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/">${ICON.back}<span>Quay lại Trang chủ</span></button></div>
      <div class="editorial-promo">
        <div class="editorial-promo-media">
          <img src="./images/selfcare-ritual.jpg" alt="Thư giãn mỗi ngày với trà thảo mộc" />
        </div>
        <div class="editorial-promo-body">
          <div class="eyebrow">THƯ VIỆN CHUNG · KHÔNG GẮN DỮ LIỆU GIẢ</div>
          <h1>Chăm mình <span class="em-gold">mỗi ngày</span></h1>
          <p class="small muted" style="margin:0;">Bài tập ngắn không dụng cụ và gợi ý bữa nhẹ Việt dễ làm tại nhà. Dừng lại ngay nếu thấy đau tăng.</p>
        </div>
      </div>
      <div class="grid-2">
        ${lib.map((item) => `
          <article class="card stack">
            <div>
              <span class="badge badge-gold">${esc(item.duration_label)}</span>
              <h3 style="margin-top:8px;">${esc(item.title)}</h3>
              <p class="small muted" style="margin:4px 0 0;">${esc(item.suitable)}</p>
            </div>
            <ol class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
              ${item.steps.map((st) => `<li>${esc(st)}</li>`).join('')}
            </ol>
          </article>
        `).join('')}
      </div>
    </div>
  `;
}

function viewHealthProfile() {
  const hp = getProfile(state.hpTarget) || { display_label: state.hpTarget === 'family' ? 'Người nhà' : 'Bản thân', conditions: [], medications: '', allergies: '', therapist_note: '' };
  const conds = state.bootstrap.conditions || [];
  const activeConds = conds.filter((c) => (hp.conditions || []).includes(c.code));
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">ĐỘNG CƠ AN TOÀN · TỰ CẢNH BÁO KHI ĐẶT BUỔI</div>
      <h1>Hồ sơ <span class="em-gold">sức khoẻ</span></h1>
      <p class="small muted" style="margin:0;">Thông tin được lưu thật trong hồ sơ riêng của bạn để tự nhắc cảnh báo khi chọn dịch vụ phù hợp.</p>
      <div class="chips">
        <button type="button" class="chip ${state.hpTarget === 'self' ? 'active' : ''}" data-action="hp-target" data-target="self">Của tôi</button>
        <button type="button" class="chip ${state.hpTarget === 'family' ? 'active' : ''}" data-action="hp-target" data-target="family">Người nhà</button>
      </div>

      ${activeConds.length ? `
        <div class="card-warn small">
          ${ICON.alert}
          <div>
            <strong>Cảnh báo an toàn đang bật (${activeConds.length} mục):</strong>
            <ul style="margin:6px 0 0 18px;padding:0;">
              ${activeConds.map((c) => `<li><strong>${esc(c.label)}:</strong> ${esc(c.warn)}</li>`).join('')}
            </ul>
          </div>
        </div>
      ` : ''}

      <form class="card stack" data-form="save-health-profile">
        <div class="field">
          <label for="hpLabel">Tên gọi dễ nhớ</label>
          <input id="hpLabel" class="input" name="display_label" value="${esc(hp.display_label)}" />
        </div>
        <div class="field">
          <label>Tình trạng cần lưu ý (chọn nhiều mục)</label>
          <div class="chips">
            ${conds.map((c) => {
    const checked = (hp.conditions || []).includes(c.code);
    return `<label class="chip ${checked ? 'active' : ''}" style="display:inline-flex;align-items:center;gap:6px;">
                <input type="checkbox" name="conditions" value="${esc(c.code)}" ${checked ? 'checked' : ''} style="accent-color:var(--primary);" />
                ${esc(c.label)}
              </label>`;
  }).join('')}
          </div>
        </div>
        <div class="field">
          <label for="hpMed">Thuốc đang dùng (không bắt buộc)</label>
          <input id="hpMed" class="input" name="medications" value="${esc(hp.medications || '')}" placeholder="Ví dụ: thuốc huyết áp buổi sáng..." />
        </div>
        <div class="field">
          <label for="hpAllergy">Dị ứng tinh dầu / thảo mộc (không bắt buộc)</label>
          <input id="hpAllergy" class="input" name="allergies" value="${esc(hp.allergies || '')}" placeholder="Ví dụ: nhạy cảm mùi quế, gừng nóng..." />
        </div>
        <div class="field">
          <label for="hpNote">Lời dặn riêng cho kỹ thuật viên</label>
          <textarea id="hpNote" class="textarea" name="therapist_note" placeholder="Ví dụ: không ấn mạnh bả vai phải, cần ghế có tựa tay...">${esc(hp.therapist_note || '')}</textarea>
        </div>
        <label class="checkbox-row">
          <input type="checkbox" name="consent_sensitive" required ${hp.consent_sensitive_at ? 'checked' : ''} />
          <span class="small">Tôi đồng ý để AnLành Care lưu các lưu ý sức khoẻ này để cảnh báo an toàn và đính kèm khi tôi chủ động đặt lịch.</span>
        </label>
        <button type="submit" class="btn btn-primary">Lưu hồ sơ an toàn</button>
      </form>
    </div>
  `;
}

function viewAuth() {
  const tab = state.authTab || 'login';
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">TÀI KHOẢN ANLÀNH CARE</div>
      <h1>${tab === 'register' ? 'Tạo tài khoản' : tab === 'reset' ? 'Đặt lại mã PIN' : 'Đăng nhập'}</h1>
      <p class="small muted" style="margin:0;">Dùng số điện thoại và mã PIN 6 số để giữ an toàn cho lịch hẹn và lưu ý sức khoẻ của bạn. Duyệt cơ sở và đọc tin không cần đăng nhập.</p>

      <div class="chips" role="tablist">
        <button type="button" class="chip ${tab === 'login' ? 'active' : ''}" data-action="auth-tab" data-tab-val="login">Đăng nhập</button>
        <button type="button" class="chip ${tab === 'register' ? 'active' : ''}" data-action="auth-tab" data-tab-val="register">Đăng ký</button>
        <button type="button" class="chip ${tab === 'reset' ? 'active' : ''}" data-action="auth-tab" data-tab-val="reset">Quên mã PIN</button>
      </div>

      ${tab === 'login' ? `
        <form class="card stack" data-form="auth-login">
          <div class="field">
            <label for="loginPhone">Số điện thoại</label>
            <input id="loginPhone" class="input" type="tel" name="phone" required placeholder="0901234567" autocomplete="tel" />
          </div>
          <div class="field">
            <label for="loginPin">Mã PIN (6 chữ số)</label>
            <input id="loginPin" class="input" type="password" inputmode="numeric" maxlength="6" name="pin" required placeholder="••••••" autocomplete="current-password" />
          </div>
          <button type="submit" class="btn btn-primary">Đăng nhập</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="auth-tab" data-tab-val="reset">Quên mã PIN?</button>
        </form>
      ` : tab === 'register' ? `
        <form class="card stack" data-form="auth-register">
          <div class="field">
            <label for="regName">Họ và tên</label>
            <input id="regName" class="input" name="full_name" required placeholder="Ví dụ: Nguyễn Minh Anh" />
          </div>
          <div class="field">
            <label for="regPhone">Số điện thoại</label>
            <input id="regPhone" class="input" type="tel" name="phone" required placeholder="0901234567" autocomplete="tel" />
          </div>
          <div class="field">
            <label for="regPin">Tự đặt mã PIN (6 chữ số)</label>
            <input id="regPin" class="input" type="password" inputmode="numeric" maxlength="6" name="pin" required placeholder="Tránh 123456 hoặc 000000" autocomplete="new-password" />
          </div>
          <label class="checkbox-row">
            <input type="checkbox" name="consent_accepted" required />
            <span class="small">Tôi đồng ý để AnLành Care tạo tài khoản và bảo mật mã PIN theo quy định dữ liệu cá nhân.</span>
          </label>
          <button type="submit" class="btn btn-primary">Tạo tài khoản</button>
        </form>
      ` : `
        <div class="stack">
          <form class="card stack" data-form="auth-reset-request">
            <h3>Bước 1: Gửi yêu cầu đặt lại PIN</h3>
            <div class="field">
              <label for="rstPhone">Số điện thoại đã đăng ký</label>
              <input id="rstPhone" class="input" type="tel" name="phone" required placeholder="0901234567" />
            </div>
            <button type="submit" class="btn btn-secondary">Gửi yêu cầu mã xác nhận</button>
            <p class="small subtle" style="margin:0;">Vì an toàn, hệ thống không tự đổi mã PIN chỉ bằng số điện thoại. Cần mã xác nhận 6 số qua SMS/Zalo hoặc đội hỗ trợ.</p>
          </form>
          <form class="card stack" data-form="auth-reset-confirm">
            <h3>Bước 2: Nhập mã xác nhận &amp; PIN mới</h3>
            <div class="field">
              <label for="rstCPhone">Số điện thoại</label>
              <input id="rstCPhone" class="input" type="tel" name="phone" required placeholder="0901234567" />
            </div>
            <div class="field">
              <label for="rstCode">Mã xác nhận 6 số</label>
              <input id="rstCode" class="input" type="text" inputmode="numeric" maxlength="6" name="reset_code" required placeholder="Nhập mã 6 số" />
            </div>
            <div class="field">
              <label for="rstNewPin">Mã PIN mới (6 chữ số)</label>
              <input id="rstNewPin" class="input" type="password" inputmode="numeric" maxlength="6" name="new_pin" required placeholder="••••••" />
            </div>
            <button type="submit" class="btn btn-primary">Đổi sang mã PIN mới</button>
          </form>
        </div>
      `}
    </div>
  `;
}

function viewChangePin() {
  if (!state.user) return viewAuth();
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">BẢO MẬT TÀI KHOẢN</div>
      <h1>Đổi mã <span class="em-gold">PIN</span></h1>
      <form class="card stack" data-form="auth-change-pin">
        <div class="field">
          <label for="oldPin">Mã PIN hiện tại</label>
          <input id="oldPin" class="input" type="password" inputmode="numeric" maxlength="6" name="old_pin" required placeholder="••••••" />
        </div>
        <div class="field">
          <label for="newPin">Mã PIN mới (6 chữ số)</label>
          <input id="newPin" class="input" type="password" inputmode="numeric" maxlength="6" name="new_pin" required placeholder="Tránh 123456" />
        </div>
        <p class="small muted" style="margin:0;">Sau khi đổi PIN, các phiên đăng nhập cũ trên thiết bị khác sẽ tự động đăng xuất.</p>
        <button type="submit" class="btn btn-primary">Lưu mã PIN mới</button>
      </form>
    </div>
  `;
}

function viewFeed() {
  const { topics, selected_topics, articles } = state.feed;
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/">${ICON.back}<span>Quay lại Trang chủ</span></button></div>
      <div class="eyebrow">TIN TỨC &amp; CẨM NANG CHỌN LỌC</div>
      <h1>Gợi ý hợp với <span class="em-gold">bạn</span></h1>
      <p class="small muted" style="margin:0;">Chọn chủ đề bạn đang quan tâm để ưu tiên bài phù hợp. Hệ thống ghi rõ lý do gợi ý, không bịa lịch sử xem.</p>

      <div class="chips">
        ${topics.map((t) => {
          const active = (selected_topics || []).includes(t.code);
          return `<button type="button" class="chip ${active ? 'active' : ''}" data-action="toggle-topic" data-topic="${esc(t.code)}">${esc(t.label)}</button>`;
        }).join('')}
      </div>

      <div class="stack">
        ${articles.map((art) => {
          const open = state.openArticleId === art.id;
          return `
            <article class="card stack">
              <div class="row-between">
                <span class="badge ${art.is_personalized ? 'badge-gold' : ''}">${esc(art.match_reason)}</span>
                <span class="small subtle">${art.read_min} phút đọc</span>
              </div>
              <h3>${esc(art.title)}</h3>
              <p class="small muted" style="margin:0;">${esc(art.summary)}</p>
              ${open ? `
                <ul class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
                  ${art.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
                </ul>
              ` : ''}
              <div class="row">
                <button type="button" class="btn btn-primary btn-sm" data-action="toggle-article" data-id="${esc(art.id)}">${open ? 'Thu gọn' : 'Đọc nhanh'}</button>
                <button type="button" class="btn ${art.is_saved ? 'btn-secondary' : 'btn-ghost'} btn-sm" data-action="save-article" data-id="${esc(art.id)}">${art.is_saved ? 'Đã lưu' : 'Lưu bài'}</button>
                <button type="button" class="btn btn-ghost btn-sm" data-action="share-article" data-id="${esc(art.id)}">${ICON.chat}<span>Chép gửi Zalo</span></button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function viewKtv() {
  if (!state.user) return viewAuth();
  const list = state.ktvBookings || [];
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">CỔNG KỸ THUẬT VIÊN</div>
      <h1>Ca chăm sóc <span class="em-gold">được giao</span></h1>
      ${list.length === 0
        ? `<div class="card stack"><h3>Chưa có ca nào được phân công</h3><p class="small muted" style="margin:0;">Quản trị viên cần gán ca trước khi hiển thị tại đây. Bạn chỉ xem được ca giao cho riêng mình.</p></div>`
        : list.map((b) => `
          <article class="card stack">
            <div class="row-between">
              <span class="badge ${b.status === 'STOPPED_UNSAFE' ? 'badge-demo' : ''}">${esc(statusLabel(b.status))}</span>
              <span class="small subtle tabular">${esc(b.slot_time)} · ${esc(b.slot_date)}</span>
            </div>
            <h3>${esc(b.service_name)}</h3>
            <div class="small muted">${esc(b.center_name)} · Khách: <strong>${esc(b.guest_name)}</strong> (${b.for_who === 'family' ? `Người nhà: ${esc(b.for_label)}` : 'Bản thân'})</div>
            <div class="card-soft small">
              <strong>Sở thích:</strong> Lực ${esc(b.preferences_snapshot?.pressure || 'Vừa')} · ${esc(b.preferences_snapshot?.room_temp || 'Ấm nhẹ')} · ${esc(b.preferences_snapshot?.scent || 'Ít mùi')}
              ${b.guest_note ? `<div style="margin-top:4px;"><strong>Ghi chú khách:</strong> ${esc(b.guest_note)}</div>` : ''}
            </div>
            ${b.health_warnings?.length ? `<div class="card-warn small">${ICON.alert}<div><strong>Cảnh báo an toàn:</strong> ${b.health_warnings.map((w) => esc(w.label)).join(', ')}</div></div>` : ''}
            <div class="row">
              ${b.status === 'PENDING_CONFIRM' ? `<button type="button" class="btn btn-primary btn-sm" data-action="ktv-status" data-id="${esc(b.id)}" data-status="CONFIRMED">Xác nhận nhận ca</button>` : ''}
              ${b.status === 'CONFIRMED' ? `<button type="button" class="btn btn-primary btn-sm" data-action="ktv-status" data-id="${esc(b.id)}" data-status="CHECKED_IN">Bắt đầu buổi</button>` : ''}
              ${b.status === 'CHECKED_IN' ? `
                <button type="button" class="btn btn-primary btn-sm" data-action="ktv-status" data-id="${esc(b.id)}" data-status="COMPLETED">Hoàn tất buổi</button>
                <button type="button" class="btn btn-danger btn-sm" data-action="ktv-stop" data-id="${esc(b.id)}">Dừng vì không an toàn</button>
              ` : ''}
            </div>
            ${b.session_summary ? `<div class="small muted"><strong>Ghi chú sau buổi:</strong> ${esc(b.session_summary)}</div>` : ''}
          </article>
        `).join('')}
    </div>
  `;
}

function viewAmbassador() {
  if (!state.user) return viewAuth();
  const data = state.ambassador;
  if (!data || !data.enrolled) {
    return `
      <div class="stack">
        <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
        <div class="eyebrow">CỘNG TÁC VIÊN · ĐẠI SỨ 1 TẦNG</div>
        <h1>Tham gia giới thiệu <span class="em-gold">minh bạch</span></h1>
        <form class="card stack" data-form="ambassador-enroll">
          <p class="small muted" style="margin:0;">Chỉ ghi nhận giới thiệu trực tiếp 1 tầng (không đa cấp, không tuyển tuyến dưới, không ép mua gói). Đại sứ không được xem hồ sơ sức khoẻ khách hàng.</p>
          <label class="checkbox-row">
            <input type="checkbox" name="consent_accepted" required />
            <span class="small">Tôi đồng ý tham gia chương trình giới thiệu trực tiếp 1 tầng minh bạch của AnLành Care.</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" name="opt_in_public" />
            <span class="small">Cho phép hiện tên &amp; mã giới thiệu của tôi trên trang tiếp đón khi khách mở link của tôi.</span>
          </label>
          <button type="submit" class="btn btn-primary">Kích hoạt mã Đại sứ</button>
        </form>
      </div>
    `;
  }
  const s = data.summary || {};
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <section class="hero" style="padding:20px 16px;">
        <div class="hero-tag"><span class="hero-dot"></span> ĐẠI SỨ 1 TẦNG MINH BẠCH</div>
        ${s.has_reconciled
          ? `<h1>${vnd(s.reconciled_amount_vnd)}</h1><p>Đã đối soát kỳ: ${esc(s.period_month)} (${s.reconciled_count} giao dịch hợp lệ).</p>`
          : `<h1>${esc(data.profile.display_name)}</h1><p>Mã giới thiệu: <strong>${esc(data.profile.ref_code)}</strong> · Chưa có kỳ đối soát nào hoàn tất.</p>`}
        <button type="button" class="btn btn-secondary" style="width:100%;" data-action="copy-ambassador-link">${ICON.chat}<span>Chia sẻ link của tôi</span></button>
      </section>
      <div class="card stack">
        <div class="row-between"><span class="small muted">Mã giới thiệu</span><strong class="tabular">${esc(data.profile.ref_code)}</strong></div>
        <div class="row-between"><span class="small muted">Chờ đối soát</span><strong class="tabular">${s.pending_count || 0} lượt</strong></div>
        <p class="small subtle" style="margin:0;">Hoa hồng chỉ tính khi giao dịch hợp lệ đã đối soát. Không truy cập thông tin sức khoẻ của người được giới thiệu.</p>
      </div>
    </div>
  `;
}

function viewAdmin() {
  if (!state.user) return viewAuth();
  const data = state.adminOverview;
  if (!data) {
    return `<div class="stack"><div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div><div class="card"><p class="muted">Đang tải bảng điều phối…</p></div></div>`;
  }
  const { stats, bookings, audit_logs } = data;
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">QUẢN TRỊ VẬN HÀNH CƠ SỞ</div>
      <h1>Điều phối <span class="em-gold">lịch hẹn</span></h1>
      <div class="mode-tiles">
        <div class="card-soft"><strong>${stats.pending}</strong><div class="small muted">Chờ xác nhận</div></div>
        <div class="card-soft"><strong>${stats.confirmed}</strong><div class="small muted">Đã xác nhận</div></div>
        <div class="card-soft"><strong>${stats.completed}</strong><div class="small muted">Hoàn tất</div></div>
        <div class="card-warn" style="padding:12px 14px;"><div><strong>${stats.stopped_unsafe}</strong><div class="small muted">Dừng an toàn</div></div></div>
      </div>
      <section class="stack">
        <h3>Danh sách lịch hẹn (đã che SĐT &amp; bệnh nền)</h3>
        ${bookings.length === 0
          ? `<div class="card"><p class="small muted" style="margin:0;">Chưa có lịch hẹn nào.</p></div>`
          : bookings.map((b) => `
            <article class="card stack">
              <div class="row-between">
                <span class="badge ${b.status === 'STOPPED_UNSAFE' ? 'badge-demo' : ''}">${esc(statusLabel(b.status))}</span>
                <span class="small subtle tabular">${esc(b.code)}</span>
              </div>
              <strong>${esc(b.service_name)} · ${esc(b.slot_time)} ${esc(b.slot_date)}</strong>
              <div class="small muted">${esc(b.center_name)} · Khách: ${esc(b.guest_name)} (${esc(b.guest_phone_masked)})</div>
              <div class="small">KTV phụ trách: <strong>${esc(b.ktv_name)}</strong> ${b.has_safety_warning ? '· <span class="badge badge-gold">Có lưu ý an toàn</span>' : ''}</div>
            </article>
          `).join('')}
      </section>
      <section class="card stack">
        <h3>Nhật ký thao tác gần nhất</h3>
        ${(audit_logs || []).length === 0
          ? `<p class="small muted" style="margin:0;">Chưa có nhật ký nào.</p>`
          : audit_logs.slice(0, 8).map((l) => `<div class="small" style="padding:6px 0;border-bottom:1px solid var(--border-subtle);"><strong>${esc(l.to_state || '')}</strong> — ${esc(l.note || l.entity_type)} <span class="subtle">(${esc((l.created_at || '').slice(0, 16))})</span></div>`).join('')}
      </section>
    </div>
  `;
}

const PALETTES = [
  { id: 'an-nhien', name: 'An Nhiên', p: '#12564A', a: '#B9893B', bg: '#F4F5F0' },
  { id: 'dat-nung', name: 'Đất Nung', p: '#7B4A2D', a: '#C07A48', bg: '#FAF4EE' },
  { id: 'suong-mai', name: 'Sương Mai', p: '#2E5B88', a: '#5D92C6', bg: '#F2F6FA' },
  { id: 'tim-tram', name: 'Tím Trầm', p: '#5B4578', a: '#8F73B5', bg: '#F6F3FA' },
  { id: 'hong-sen', name: 'Hồng Sen', p: '#823A5F', a: '#BC6692', bg: '#FAF3F6' },
  { id: 'muc-nho', name: 'Dễ đọc nhất', p: '#162026', a: '#6E4E16', bg: '#F7F5EF' },
];

function swatchSvg(p, a, bg) {
  return `<svg viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32,32 L32,0 A32,32 0 0,1 60,48 Z" fill="${a}"/>
    <path d="M32,32 L60,48 A32,32 0 0,1 4,48 Z" fill="${bg}"/>
    <path d="M32,32 L4,48 A32,32 0 0,1 32,0 Z" fill="${p}"/>
    <circle cx="32" cy="32" r="31" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
  </svg>`;
}

const FONT_LABELS = ['Nhỏ (88%)', 'Vừa (100% · mặc định)', 'Lớn (112%)', 'Rất lớn (125%)'];

function modeHintText() {
  const sysDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  if ((state.ui.mode || 'auto') === 'auto') {
    return `Đang theo chế độ của máy — máy bạn đang dùng giao diện ${sysDark ? 'tối' : 'sáng'}.`;
  }
  return state.ui.mode === 'dark' ? 'Đang cố định chế độ tối dịu mắt.' : 'Đang cố định chế độ sáng rõ nét.';
}

function viewMe() {
  return `
    <div class="stack">
      <div class="eyebrow">CÁ NHÂN HOÁ &amp; MINH BẠCH</div>
      <h1>Cài đặt của <span class="em-gold">bạn</span></h1>

      <section class="card stack">
        ${state.user
          ? `<div class="row-between">
              <div>
                <div class="eyebrow">ĐÃ ĐĂNG NHẬP</div>
                <h3>${esc(state.user.full_name)}</h3>
                <div class="small muted">${esc(state.user.phone_masked)}</div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-action="auth-logout">Đăng xuất</button>
            </div>
            <div class="row">
              <button type="button" class="btn btn-secondary btn-sm" data-nav="/doi-pin">Đổi mã PIN</button>
              <button type="button" class="btn btn-ghost btn-sm" data-nav="/tin-tuc">Tin tức hợp với bạn</button>
            </div>`
          : `<div class="row-between">
              <div>
                <div class="eyebrow">TÀI KHOẢN</div>
                <h3>Đăng nhập / Đăng ký</h3>
                <div class="small muted">Dùng SĐT + mã PIN 6 số để giữ an toàn lịch hẹn.</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-nav="/tai-khoan">Mở</button>
            </div>`}
      </section>

      <section class="card stack">
        <h3>Không gian theo vai trò (1 tài khoản)</h3>
        <div class="grid-2">
          <button type="button" class="btn btn-ghost" data-nav="/dai-su">${ICON.users}<span>Cộng tác viên / Đại sứ (1 tầng)</span></button>
          <button type="button" class="btn btn-ghost" data-nav="/ktv">${ICON.activity}<span>Cổng Kỹ thuật viên (KTV)</span></button>
          <button type="button" class="btn btn-ghost" data-nav="/quan-tri">${ICON.building}<span>Quản trị cơ sở (Admin)</span></button>
        </div>
      </section>

      <section class="card stack">
        <h3>Tiện ích chăm sóc</h3>
        <div class="grid-2">
          <button type="button" class="btn btn-secondary" data-nav="/tin-tuc">${ICON.sparkle}<span>Tin tức hợp với bạn</span></button>
          <button type="button" class="btn btn-secondary" data-nav="/ho-so-suc-khoe">${ICON.shield}<span>Hồ sơ sức khoẻ &amp; cảnh báo</span></button>
          <button type="button" class="btn btn-ghost" data-nav="/bao-cao">${ICON.activity}<span>Báo cáo gửi bác sĩ</span></button>
          <button type="button" class="btn btn-ghost" data-nav="/quyen-rieng-tu">${ICON.check}<span>Quyền riêng tư &amp; dữ liệu</span></button>
          <button type="button" class="btn btn-ghost" data-nav="/ho-tro">${ICON.chat}<span>Hỗ trợ nhanh</span></button>
          <a class="btn btn-ghost" href="./gioi-thieu.html">${ICON.arrowRight}<span>Giới thiệu &amp; cách cài app</span></a>
        </div>
      </section>

      <section class="card stack" style="gap:18px;">
        <h3>Cài đặt hiển thị</h3>

        <div class="ds-group">
          <div class="ds-label">Mẫu giao diện</div>
          <div class="tpl-grid">
            ${[['an-lanh', 'An Lành'], ['ban-ro', 'Bản Rõ'], ['thu-tich', 'Thư Tịch'], ['khoi-noi', 'Khối Nổi']].map(([k, lbl]) => `
              <button type="button" class="tpl-card ${state.ui.template === k ? 'active' : ''}" data-action="set-template" data-val="${k}">
                <span class="tpl-mini m-${k}">
                  <span class="tpl-aa">Aa</span>
                  <span class="tpl-lines"><span class="tpl-line"></span><span class="tpl-line short"></span></span>
                </span>
                <span class="tpl-name">${lbl}</span>
              </button>
            `).join('')}
          </div>
          <p class="ds-hint">Mẫu đổi hình khối, viền và độ nổi — giữ nguyên màu bạn chọn.</p>
        </div>

        <div class="ds-group">
          <div class="ds-label">Bảng màu</div>
          <div class="swatch-grid">
            ${PALETTES.map((pl) => `
              <button type="button" class="swatch-btn ${state.ui.theme === pl.id ? 'active' : ''}" data-action="set-theme" data-val="${pl.id}" aria-label="Bảng màu ${pl.name}">
                <span class="swatch-ring">${swatchSvg(pl.p, pl.a, pl.bg)}</span>
                <span class="swatch-lbl">${pl.name}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="ds-group">
          <div class="ds-label">Sáng · tối</div>
          <div class="mode-grid">
            <button type="button" class="mode-btn ${(state.ui.mode || 'auto') === 'auto' ? 'active' : ''}" data-action="set-mode" data-val="auto" aria-label="Theo máy">
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg>
              <span>Theo máy</span>
            </button>
            <button type="button" class="mode-btn ${state.ui.mode === 'light' ? 'active' : ''}" data-action="set-mode" data-val="light" aria-label="Chế độ sáng">
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
              <span>Sáng</span>
            </button>
            <button type="button" class="mode-btn ${state.ui.mode === 'dark' ? 'active' : ''}" data-action="set-mode" data-val="dark" aria-label="Chế độ tối">
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/></svg>
              <span>Tối</span>
            </button>
          </div>
          <p class="ds-hint">${esc(modeHintText())}</p>
        </div>

        <div class="ds-group">
          <div class="ds-label">Cỡ chữ</div>
          <div class="font-slider-card">
            <div class="font-slider-top">
              <span class="font-slider-preview" style="font-size:${[14, 16, 18, 20][Number(state.ui.fontSize) || 1]}px;">Aa · Cỡ chữ mẫu</span>
              <span class="badge">${esc(FONT_LABELS[Number(state.ui.fontSize) || 1])}</span>
            </div>
            <input type="range" class="font-range" min="0" max="3" step="1" value="${Number(state.ui.fontSize) || 1}" data-action-range="font-size" aria-label="Chọn cỡ chữ" />
            <div class="font-stops"><span>Nhỏ</span><span>Vừa</span><span>Lớn</span><span>Rất lớn</span></div>
          </div>
        </div>
      </section>

      <section class="card stack">
        <div class="row-between">
          <div style="flex:1;min-width:200px;">
            <h3>Thông báo nhắc lịch</h3>
            <p class="small muted" style="margin:4px 0 0;">${esc(notifStatusText())}</p>
          </div>
          <button type="button" class="btn ${state.ui.notifEnabled ? 'btn-primary' : 'btn-secondary'}" data-action="toggle-notif">
            ${state.ui.notifEnabled ? 'Đang BẬT' : 'Bật thông báo'}
          </button>
        </div>
      </section>

      <section class="card stack">
        <div class="row-between">
          <div>
            <h3>Chế độ xem dữ liệu minh họa</h3>
            <p class="small muted" style="margin:4px 0 0;">Mặc định luôn TẮT để bạn không nhầm với hồ sơ thật. Chỉ bật khi muốn xem mẫu tiến triển.</p>
          </div>
          <button type="button" class="btn ${state.demoMode ? 'btn-primary' : 'btn-secondary'}" data-action="toggle-demo">
            ${state.demoMode ? 'Đang BẬT (bấm để tắt)' : 'Đang TẮT'}
          </button>
        </div>
      </section>
    </div>
  `;
}

function viewPrivacy() {
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/toi">${ICON.back}<span>Quay lại Tôi</span></button></div>
      <div class="eyebrow">MINH BẠCH DỮ LIỆU CÁ NHÂN</div>
      <h1>Quyền riêng tư &amp; <span class="em-gold">dữ liệu</span></h1>
      <div class="grid-2">
        <section class="card stack">
          <h3>ĐANG LƯU TRÊN HỆ THỐNG</h3>
          <ul class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            <li>Họ tên và số điện thoại bạn nhập khi đặt lịch.</li>
            <li>Lưu ý sức khoẻ bạn chủ động tích đồng ý để cảnh báo an toàn.</li>
            <li>Lịch hẹn và chỉ số mức đau bạn tự ghi.</li>
            <li>Cài đặt giao diện (lưu ngay trên máy của bạn).</li>
          </ul>
        </section>
        <section class="card stack">
          <h3>KHÔNG THU THẬP</h3>
          <ul class="small" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
            <li>Không lưu thông tin thẻ ngân hàng hay ví thanh toán.</li>
            <li>Không theo dõi vị trí GPS ngầm.</li>
            <li>Không ép tạo mật khẩu dài khi chỉ cần đặt 1 buổi.</li>
            <li>Không trộn dữ liệu giữa các tổ chức/cơ sở khác nhau.</li>
          </ul>
        </section>
      </div>
      <section class="card stack">
        <h3>Tự chủ dữ liệu của bạn</h3>
        <div class="row">
          <button type="button" class="btn btn-secondary" data-action="export-data">Tải toàn bộ dữ liệu (JSON)</button>
          <button type="button" class="btn btn-danger" data-action="reset-data">Xoá dữ liệu của tôi trên máy chủ</button>
        </div>
      </section>
    </div>
  `;
}

function viewSupport() {
  const org = state.bootstrap.org;
  return `
    <div class="stack">
      <div><button type="button" class="btn btn-ghost btn-sm" data-nav="/">${ICON.back}<span>Quay lại Trang chủ</span></button></div>
      <div class="eyebrow">HỖ TRỢ THẬT · CON NGƯỜI THẬT</div>
      <h1>Hỗ trợ <span class="em-gold">nhanh</span></h1>
      <section class="card stack">
        <p class="muted" style="margin:0;">Cần chọn cơ sở cho người lớn tuổi, đổi giờ gấp hoặc hỏi trước về tình trạng sức khoẻ? Liên hệ trực tiếp đội điều phối:</p>
        <div class="small"><strong>Giờ trực:</strong> ${esc(org.support_hours)}</div>
        <div class="small"><strong>Chính sách thanh toán &amp; huỷ:</strong> ${esc(org.policy_summary)}</div>
        <div class="row">
          <a class="btn btn-primary" href="tel:${esc(org.hotline.replace(/\s/g, ''))}">${ICON.phone}<span>Gọi hỗ trợ: ${esc(org.hotline)}</span></a>
          <a class="btn btn-secondary" href="${esc(org.zalo_url)}" target="_blank" rel="noopener">${ICON.chat}<span>Nhắn qua Zalo</span></a>
        </div>
        <div class="card-warn small">${ICON.alert}<div><strong>Lưu ý an toàn:</strong> AnLành Care không bao giờ hỏi mật khẩu hay mã xác thực của bạn. Trường hợp khẩn cấp xin gọi <strong>115</strong>.</div></div>
      </section>
    </div>
  `;
}

/* ==================== RENDER & EVENTS ==================== */

async function render() {
  applyUiPrefs();
  if (!state.bootstrap) {
    appEl.innerHTML = `<div class="card"><p class="muted">Đang tải AnLành Care…</p></div>`;
    return;
  }
  const path = currentRoute();
  updateActiveNav(path);

  if (path === '/' || path === '/index.html') {
    appEl.innerHTML = viewHome();
  } else if (path.startsWith('/co-so/')) {
    appEl.innerHTML = viewCenterDetail(decodeURIComponent(path.replace('/co-so/', '')));
  } else if (path.startsWith('/dat-lich')) {
    await loadSlots();
    appEl.innerHTML = viewBooking();
  } else if (path.startsWith('/lich-hen')) {
    await loadBookings();
    appEl.innerHTML = viewAppointments();
  } else if (path.startsWith('/tien-trien')) {
    await loadProgress();
    appEl.innerHTML = viewProgress();
  } else if (path.startsWith('/bao-cao')) {
    await loadProgress();
    appEl.innerHTML = viewReport();
  } else if (path.startsWith('/cham-minh')) {
    appEl.innerHTML = viewSelfCare();
  } else if (path.startsWith('/ho-so-suc-khoe')) {
    appEl.innerHTML = viewHealthProfile();
  } else if (path.startsWith('/quyen-rieng-tu')) {
    appEl.innerHTML = viewPrivacy();
  } else if (path.startsWith('/ho-tro')) {
    appEl.innerHTML = viewSupport();
  } else if (path.startsWith('/tai-khoan')) {
    appEl.innerHTML = viewAuth();
  } else if (path.startsWith('/doi-pin')) {
    appEl.innerHTML = viewChangePin();
  } else if (path.startsWith('/tin-tuc')) {
    await loadFeed();
    appEl.innerHTML = viewFeed();
  } else if (path.startsWith('/ktv')) {
    if (state.user) {
      try { state.ktvBookings = (await api('/api/ktv/bookings')).bookings || []; }
      catch (err) { toast(err.message); state.ktvBookings = []; }
    }
    appEl.innerHTML = viewKtv();
  } else if (path.startsWith('/dai-su')) {
    if (state.user) {
      try { state.ambassador = await api('/api/ambassador/dashboard'); }
      catch (err) { toast(err.message); state.ambassador = null; }
    }
    appEl.innerHTML = viewAmbassador();
  } else if (path.startsWith('/quan-tri')) {
    if (state.user) {
      try { state.adminOverview = await api('/api/admin/overview'); }
      catch (err) { toast(err.message); state.adminOverview = null; }
    }
    appEl.innerHTML = viewAdmin();
  } else if (path.startsWith('/toi')) {
    appEl.innerHTML = viewMe();
  } else {
    appEl.innerHTML = viewHome();
  }
}

document.addEventListener('click', async (e) => {
  const navEl = e.target.closest('[data-nav]');
  if (navEl) {
    e.preventDefault();
    navigate(navEl.getAttribute('data-nav'));
    return;
  }
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.getAttribute('data-action');

  try {
    if (action === 'set-who' || action === 'book-who') {
      state.draft.for_who = btn.dataset.who;
      state.draft.for_label = btn.dataset.who === 'family' ? 'Người nhà' : 'Bản thân';
      render();
    } else if (action === 'filter-need') {
      state.draft.need = state.draft.need === btn.dataset.need ? '' : btn.dataset.need;
      state.draft.category = '';
      render();
    } else if (action === 'filter-cat') {
      state.draft.category = state.draft.category === btn.dataset.cat ? '' : btn.dataset.cat;
      state.draft.need = '';
      render();
    } else if (action === 'filter-reset') {
      state.draft.need = ''; state.draft.category = ''; state.draft.search = '';
      render();
    } else if (action === 'pick-service') {
      state.draft.center_id = btn.dataset.center;
      state.draft.service_id = btn.dataset.service;
      state.draft.slot_time = '';
      state.lastCreatedBooking = null;
      navigate('/dat-lich');
    } else if (action === 'pick-date') {
      state.draft.slot_date = btn.dataset.date;
      state.draft.slot_time = '';
      await loadSlots();
      render();
    } else if (action === 'pick-slot') {
      state.draft.slot_time = btn.dataset.time;
      render();
    } else if (action === 'copy-zalo') {
      const code = btn.dataset.code;
      const b = (state.lastCreatedBooking?.code === code ? state.lastCreatedBooking : state.bookings.find((x) => x.code === code));
      if (b) {
        await navigator.clipboard?.writeText(buildShareMessage(b));
        toast('Đã chép tin lịch hẹn để dán gửi Zalo cho người nhà.');
      }
    } else if (action === 'download-ics') {
      const code = btn.dataset.code;
      const b = (state.lastCreatedBooking?.code === code ? state.lastCreatedBooking : state.bookings.find((x) => x.code === code));
      if (b) {
        const blob = new Blob([buildIcs(b)], { type: 'text/calendar;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `anlanh-${b.code}.ics`;
        a.click();
        toast('Đã tải tệp lịch hẹn (.ics).');
      }
    } else if (action === 'cancel-booking') {
      await api(`/api/bookings/${btn.dataset.id}/status`, { method: 'PATCH', body: { status: 'CANCELLED_BY_GUEST' } });
      toast('Đã huỷ lịch hẹn.');
      await loadBookings();
      render();
    } else if (action === 'pain-who') {
      state.painForWho = btn.dataset.who;
      render();
    } else if (action === 'pick-pain') {
      state.selectedPain = Number(btn.dataset.score);
      render();
    } else if (action === 'save-pain') {
      await api('/api/checkins', {
        method: 'POST',
        body: { for_who: state.painForWho, score: state.selectedPain, note: state.painNote },
      });
      state.painNote = '';
      toast('Đã lưu chỉ số hôm nay.');
      await loadProgress();
      render();
    } else if (action === 'print-report') {
      window.print();
    } else if (action === 'hp-target') {
      state.hpTarget = btn.dataset.target;
      render();
    } else if (action === 'set-theme') {
      state.ui.theme = btn.dataset.val;
      applyUiPrefs();
      render();
    } else if (action === 'auth-tab') {
      state.authTab = btn.dataset.tabVal;
      render();
    } else if (action === 'auth-logout') {
      await api('/api/auth/logout', { method: 'POST' });
      state.authToken = '';
      state.user = null;
      localStorage.removeItem(STORAGE_TOKEN);
      toast('Đã đăng xuất an toàn.');
      render();
    } else if (action === 'toggle-topic') {
      const code = btn.dataset.topic;
      const cur = new Set(state.feed.selected_topics || []);
      if (cur.has(code)) cur.delete(code); else cur.add(code);
      const next = [...cur];
      state.feed.selected_topics = next;
      localStorage.setItem(STORAGE_TOPICS, JSON.stringify(next));
      if (state.user) {
        await api('/api/feed/interests', { method: 'POST', body: { topics: next } });
      }
      await loadFeed();
      render();
    } else if (action === 'toggle-article') {
      state.openArticleId = state.openArticleId === btn.dataset.id ? '' : btn.dataset.id;
      render();
    } else if (action === 'save-article') {
      const res = await api('/api/feed/save', { method: 'POST', body: { article_id: btn.dataset.id } });
      toast(res.is_saved ? 'Đã lưu bài viết.' : 'Đã bỏ lưu bài viết.');
      await loadFeed();
      render();
    } else if (action === 'share-article') {
      const art = (state.feed.articles || []).find((a) => a.id === btn.dataset.id);
      if (art) {
        const text = `[AnLành Care] ${art.title}\n${art.summary}\n• ${art.points.join('\n• ')}`;
        await navigator.clipboard?.writeText(text);
        toast('Đã chép tóm tắt bài viết để dán gửi Zalo.');
      }
    } else if (action === 'copy-ambassador-link') {
      if (state.ambassador?.share_text) {
        await navigator.clipboard?.writeText(state.ambassador.share_text);
        toast('Đã chép link giới thiệu 1 tầng để dán gửi Zalo.');
      }
    } else if (action === 'ktv-status') {
      await api(`/api/ktv/bookings/${btn.dataset.id}/status`, { method: 'POST', body: { status: btn.dataset.status } });
      toast('Đã cập nhật trạng thái ca.');
      state.ktvBookings = (await api('/api/ktv/bookings')).bookings || [];
      render();
    } else if (action === 'ktv-stop') {
      const reason = prompt('Ghi rõ lý do dừng vì không an toàn (VD: khách chóng mặt, huyết áp tăng):');
      if (reason && reason.trim().length >= 5) {
        await api(`/api/ktv/bookings/${btn.dataset.id}/status`, { method: 'POST', body: { status: 'STOPPED_UNSAFE', summary: reason.trim() } });
        toast('Đã dừng ca an toàn và báo quản trị.');
        state.ktvBookings = (await api('/api/ktv/bookings')).bookings || [];
        render();
      } else if (reason !== null) {
        toast('Vui lòng ghi rõ lý do ít nhất 5 ký tự.');
      }
    } else if (action === 'set-mode') {
      state.ui.mode = btn.dataset.val;
      applyUiPrefs();
      render();
    } else if (action === 'toggle-notif') {
      if (!('Notification' in window)) {
        toast('Trình duyệt này chưa hỗ trợ thông báo (iPhone hãy thêm app ra màn hình chính trước).');
        return;
      }
      if (state.ui.notifEnabled) {
        state.ui.notifEnabled = false;
        applyUiPrefs();
        toast('Đã tắt nhắc lịch trên máy này.');
        render();
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        state.ui.notifEnabled = true;
        applyUiPrefs();
        toast('Đã bật thông báo nhắc lịch.');
      } else {
        state.ui.notifEnabled = false;
        applyUiPrefs();
        toast('Chưa bật được — hãy cho phép thông báo trong cài đặt trình duyệt.');
      }
      render();
    } else if (action === 'set-template') {
      state.ui.template = btn.dataset.val;
      applyUiPrefs();
      render();
    } else if (action === 'set-font') {
      state.ui.fontSize = btn.dataset.val;
      applyUiPrefs();
      render();
    } else if (action === 'toggle-demo') {
      state.demoMode = !state.demoMode;
      localStorage.setItem(STORAGE_DEMO, state.demoMode ? '1' : '0');
      applyUiPrefs();
      toast(state.demoMode ? 'Đã bật dữ liệu minh họa (có gắn nhãn rõ).' : 'Đã tắt dữ liệu minh họa.');
      render();
    } else if (action === 'export-data') {
      const data = await api('/api/privacy/export');
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'du-lieu-anlanh-care.json';
      a.click();
      toast('Đã tải tệp dữ liệu cá nhân.');
    } else if (action === 'reset-data') {
      await api('/api/privacy/reset', { method: 'DELETE' });
      state.bookings = [];
      state.lastCreatedBooking = null;
      await loadBootstrap();
      toast('Đã xoá toàn bộ dữ liệu của bạn trên máy chủ.');
      render();
    }
  } catch (err) {
    toast(err.message || 'Có lỗi xảy ra.');
  }
});

document.addEventListener('change', async (e) => {
  if (e.target.matches('[data-action="change-center"]')) {
    state.draft.center_id = e.target.value;
    const firstSrv = state.bootstrap.services.find((s) => s.center_id === state.draft.center_id);
    state.draft.service_id = firstSrv?.id || '';
    state.draft.slot_time = '';
    await loadSlots();
    render();
  } else if (e.target.matches('[data-action="change-service"]')) {
    state.draft.service_id = e.target.value;
    render();
  } else if (e.target.matches('[data-draft]')) {
    state.draft[e.target.dataset.draft] = e.target.value;
  } else if (e.target.matches('[data-draft-check]')) {
    state.draft[e.target.dataset.draftCheck] = e.target.checked;
  } else if (e.target.matches('input[name="conditions"]')) {
    e.target.closest('label')?.classList.toggle('active', e.target.checked);
  }
});

document.addEventListener('input', (e) => {
  if (e.target.matches('[data-action-range="font-size"]')) {
    state.ui.fontSize = String(e.target.value);
    applyUiPrefs();
    render();
  } else if (e.target.matches('[data-draft]')) {
    state.draft[e.target.dataset.draft] = e.target.value;
  } else if (e.target.matches('[data-draft-pain-note]')) {
    state.painNote = e.target.value;
  }
});

document.addEventListener('submit', async (e) => {
  if (e.target.matches('[data-form="home-search"]')) {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.draft.search = String(fd.get('q') || '');
    render();
    return;
  }
  if (e.target.matches('[data-form="submit-booking"]')) {
    e.preventDefault();
    try {
      const res = await api('/api/bookings', {
        method: 'POST',
        body: {
          center_id: state.draft.center_id,
          service_id: state.draft.service_id,
          for_who: state.draft.for_who,
          for_label: state.draft.for_label,
          slot_date: state.draft.slot_date,
          slot_time: state.draft.slot_time,
          guest_name: state.draft.guest_name,
          guest_phone: state.draft.guest_phone,
          guest_note: state.draft.guest_note,
          consent_accepted: state.draft.consent_accepted,
          preferences: {
            pressure: state.draft.pressure,
            room_temp: state.draft.room_temp,
            scent: state.draft.scent,
          },
        },
      });
      state.lastCreatedBooking = res.booking;
      state.draft.slot_time = '';
      await loadSlots();
      toast(`Đã gửi lịch hẹn ${res.booking.code}.`);
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      toast(err.message);
    }
    return;
  }
  if (e.target.matches('[data-form="save-health-profile"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      await api('/api/health-profile', {
        method: 'POST',
        body: {
          target_type: state.hpTarget,
          display_label: fd.get('display_label'),
          conditions: fd.getAll('conditions'),
          medications: fd.get('medications'),
          allergies: fd.get('allergies'),
          therapist_note: fd.get('therapist_note'),
          consent_sensitive: fd.get('consent_sensitive') === 'on',
        },
      });
      await loadBootstrap();
      toast('Đã lưu hồ sơ sức khoẻ an toàn.');
      render();
    } catch (err) {
      toast(err.message);
    }
    return;
  }
  if (e.target.matches('[data-form="auth-login"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const res = await api('/api/auth/login', { method: 'POST', body: { phone: fd.get('phone'), pin: fd.get('pin') } });
      state.authToken = res.token;
      state.user = res.user;
      localStorage.setItem(STORAGE_TOKEN, res.token);
      toast(`Chào ${res.user.full_name}.`);
      navigate('/toi');
    } catch (err) { toast(err.message); }
    return;
  }
  if (e.target.matches('[data-form="auth-register"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const res = await api('/api/auth/register', {
        method: 'POST',
        body: {
          full_name: fd.get('full_name'),
          phone: fd.get('phone'),
          pin: fd.get('pin'),
          consent_accepted: fd.get('consent_accepted') === 'on',
          interests: state.feed.selected_topics || [],
        },
      });
      state.authToken = res.token;
      state.user = res.user;
      localStorage.setItem(STORAGE_TOKEN, res.token);
      toast('Đã tạo tài khoản an toàn.');
      navigate('/toi');
    } catch (err) { toast(err.message); }
    return;
  }
  if (e.target.matches('[data-form="auth-change-pin"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const res = await api('/api/auth/change-pin', { method: 'POST', body: { old_pin: fd.get('old_pin'), new_pin: fd.get('new_pin') } });
      state.authToken = res.token;
      localStorage.setItem(STORAGE_TOKEN, res.token);
      toast('Đã đổi mã PIN và đăng xuất các phiên cũ.');
      navigate('/toi');
    } catch (err) { toast(err.message); }
    return;
  }
  if (e.target.matches('[data-form="auth-reset-request"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      const res = await api('/api/auth/reset-request', { method: 'POST', body: { phone: fd.get('phone') } });
      toast(res.message);
    } catch (err) { toast(err.message); }
    return;
  }
  if (e.target.matches('[data-form="auth-reset-confirm"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      await api('/api/auth/reset-confirm', {
        method: 'POST',
        body: { phone: fd.get('phone'), reset_code: fd.get('reset_code'), new_pin: fd.get('new_pin') },
      });
      state.authTab = 'login';
      toast('Đã đặt lại mã PIN. Vui lòng đăng nhập lại.');
      render();
    } catch (err) { toast(err.message); }
    return;
  }
  if (e.target.matches('[data-form="ambassador-enroll"]')) {
    e.preventDefault();
    try {
      const fd = new FormData(e.target);
      await api('/api/ambassador/enroll', {
        method: 'POST',
        body: { consent_accepted: fd.get('consent_accepted') === 'on', opt_in_public: fd.get('opt_in_public') === 'on' },
      });
      state.ambassador = await api('/api/ambassador/dashboard');
      toast('Đã kích hoạt mã Đại sứ 1 tầng.');
      render();
    } catch (err) { toast(err.message); }
  }
});

document.getElementById('demoBannerOff')?.addEventListener('click', () => {
  state.demoMode = false;
  localStorage.setItem(STORAGE_DEMO, '0');
  applyUiPrefs();
  render();
});

window.addEventListener('hashchange', () => render());
window.addEventListener('online', () => { offlineBannerEl.hidden = true; toast('Đã có mạng trở lại.'); });
window.addEventListener('offline', () => { offlineBannerEl.hidden = false; });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => { });
}

(async function init() {
  applyUiPrefs();
  offlineBannerEl.hidden = navigator.onLine;
  try {
    await Promise.all([loadBootstrap(), loadAuthMe()]);
    await render();
  } catch (err) {
    appEl.innerHTML = `<div class="card-err">Không tải được dữ liệu: ${esc(err.message)}</div>`;
  }
})();
