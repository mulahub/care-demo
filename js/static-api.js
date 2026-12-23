// Static Demo Backend Adapter for GitHub Pages (https://mulahub.github.io/care-demo/)
// Reuses the exact same domain modules from services/*.js backed by localStorage (zero external server).
import { CONDITIONS, QUICK_NEEDS, evaluateContraindications } from '../services/contraindications.js';
import { buildUpcomingDates, computeSlots } from '../services/slots.js';
import { validateBookingInput, canTransitionBooking, generateBookingCode, maskPhone } from '../services/bookings.js';
import { DEMO_SELF_CARE_LIBRARY, painLevelLabel, buildDemoProgressBundle } from '../services/progress.js';
import { normalizePhone, validatePin, randomSaltHex, hashPin, verifyPin, generateSessionToken, hashToken } from '../services/auth.js';
import { FEED_TOPICS, rankArticlesForUser } from '../services/feed.js';
import { generateRefCode, summarizeAmbassadorLedger, buildAmbassadorShareMessage } from '../services/roles.js';

const KEY = 'anlanh_pages_db_v1';

const ORG = {
  id: 'org_anlanh',
  slug: 'anlanh-demo',
  name: 'AnLành Care',
  hotline: '1900 0000',
  zalo_url: 'https://zalo.me/',
  support_hours: '08:00 – 20:00 mỗi ngày',
  policy_summary: 'Thanh toán trực tiếp tại cơ sở sau buổi chăm sóc. Đổi hoặc huỷ miễn phí trước giờ hẹn 2 tiếng qua nút Gọi hoặc Zalo của cơ sở.',
  status: 'active',
};

const CENTERS = [
  {
    id: 'ctr_thao_moc', org_id: 'org_anlanh', slug: 'duong-sinh-thao-moc-quan-1',
    name: 'Dưỡng Sinh Thảo Mộc — Quận 1', category_main: 'Chăm sóc sức khoẻ & Dưỡng sinh',
    province: 'TP. Hồ Chí Minh', ward: 'Phường Bến Nghé', address: 'Số 18 Nguyễn Huệ (mẫu minh họa)',
    phone: '0900 111 222', zalo_url: 'https://zalo.me/0900111222', map_url: 'https://maps.google.com/?q=Ben+Nghe+Quan+1+TPHCM',
    open_time: '08:00', close_time: '20:00',
    summary: 'Không gian yên tĩnh mùi thảo mộc Việt, chuyên cổ vai gáy, gội đầu dưỡng sinh và phục hồi giấc ngủ sâu cho người làm văn phòng và người lớn tuổi.',
    best_for: 'Người mỏi cổ vai gáy, mất ngủ, stress kéo dài, đặt hộ bố mẹ đi thư giãn cuối tuần.',
    cautions: 'Báo trước nếu huyết áp cao, mới phẫu thuật hoặc đang mang thai để kỹ thuật viên giảm lực và bỏ xông nóng.',
    verified_label: 'Cơ sở mẫu đã xác minh', price_from_vnd: 290000, is_sample: 1,
  },
  {
    id: 'ctr_an_khang', org_id: 'org_anlanh', slug: 'phuc-hoi-an-khang-ba-dinh',
    name: 'Phục Hồi Vận Động An Khang — Ba Đình', category_main: 'Phục hồi & Vận động',
    province: 'Hà Nội', ward: 'Phường Liễu Giai', address: 'Số 42 Liễu Giai (mẫu minh họa)',
    phone: '0900 333 444', zalo_url: 'https://zalo.me/0900333444', map_url: 'https://maps.google.com/?q=Lieu+Giai+Ba+Dinh+Ha+Noi',
    open_time: '08:00', close_time: '19:00',
    summary: 'Tập trung vào vật lý trị liệu nhẹ nhàng, giãn cơ và theo dõi tiến triển vận động từng tuần cho người cao tuổi, sau mổ khớp hoặc sau tai biến giai đoạn ổn định.',
    best_for: 'Người cao tuổi cần phục hồi đi lại, đau lưng mạn tính, người nhà muốn theo dõi tiến độ từng buổi.',
    cautions: 'Không thay thế cấp cứu hoặc điều trị y khoa chuyên sâu. Có biểu hiện cấp tính xin gọi 115.',
    verified_label: 'Cơ sở mẫu đã xác minh', price_from_vnd: 450000, is_sample: 1,
  },
  {
    id: 'ctr_sen_viet', org_id: 'org_anlanh', slug: 'spa-sen-viet-hai-chau',
    name: 'Sen Việt Spa & Nghỉ Dưỡng — Hải Châu', category_main: 'Massage & Thư giãn',
    province: 'Đà Nẵng', ward: 'Phường Hải Châu 1', address: 'Số 25 Bạch Đằng (mẫu minh họa)',
    phone: '0900 555 666', zalo_url: 'https://zalo.me/0900555666', map_url: 'https://maps.google.com/?q=Bach+Dang+Hai+Chau+Da+Nang',
    open_time: '09:00', close_time: '21:00',
    summary: 'Trải nghiệm yên tĩnh kiểu nghỉ dưỡng 5 sao: đón bằng trà ấm, ghi nhớ sẵn lực tay, nhiệt độ phòng và tinh dầu yêu thích để khách không phải nhắc lại.',
    best_for: 'Khách đi nghỉ, cặp đôi, người muốn không gian riêng tư không chèo kéo mua gói.',
    cautions: 'Vui lòng ghi rõ dị ứng tinh dầu hoặc da nhạy cảm trong Thẻ sở thích trước khi đến.',
    verified_label: 'Cơ sở mẫu đã xác minh', price_from_vnd: 380000, is_sample: 1,
  },
  {
    id: 'ctr_me_be', org_id: 'org_anlanh', slug: 'to-am-me-va-be-binh-thanh',
    name: 'Tổ Ấm Mẹ & Bé — Bình Thạnh', category_main: 'Chăm sóc Mẹ & Bé',
    province: 'TP. Hồ Chí Minh', ward: 'Phường 19', address: 'Số 10 Nguyễn Gia Trí (mẫu minh họa)',
    phone: '0900 777 888', zalo_url: 'https://zalo.me/0900777888', map_url: 'https://maps.google.com/?q=Binh+Thanh+TPHCM',
    open_time: '08:00', close_time: '18:00',
    summary: 'Chăm sóc mẹ bầu, mẹ sau sinh và tắm bé dịu nhẹ theo giờ hẹn riêng, vệ sinh kỹ lưỡng và có hướng dẫn chăm sóc tại nhà dễ hiểu cho gia đình.',
    best_for: 'Mẹ bầu từ tháng thứ 4, mẹ sau sinh phục hồi cơ thể, bố mẹ trẻ cần chăm sóc bé sơ sinh.',
    cautions: 'Phòng riêng sạch sẽ; mẹ bầu 3 tháng đầu hoặc có chỉ định đặc biệt vui lòng hỏi bác sĩ trước.',
    verified_label: 'Cơ sở mẫu đã xác minh', price_from_vnd: 320000, is_sample: 1,
  },
];

const SERVICES = [
  { id: 'srv_goi_duong_sinh', org_id: 'org_anlanh', center_id: 'ctr_thao_moc', slug: 'goi-dau-duong-sinh-thao-moc', category: 'Chăm sóc sức khoẻ & Dưỡng sinh', name: 'Gội đầu dưỡng sinh thảo mộc', duration_min: 60, price_vnd: 290000, tags: ['thu-gian', 'giac-ngu', 'nguoi-nha'], contraindication_codes: ['post_surgery_recent'], suitable_for: 'Người mỏi đầu, khó ngủ, căng thẳng công việc, bố mẹ muốn thư giãn nhẹ.', cautions: 'Tránh ngả cổ quá sâu nếu mới phẫu thuật vùng cổ vai dưới 6 tuần.' },
  { id: 'srv_co_vai_gay', org_id: 'org_anlanh', center_id: 'ctr_thao_moc', slug: 'tri-lieu-co-vai-gay-nhe-nhang', category: 'Chăm sóc sức khoẻ & Dưỡng sinh', name: 'Chăm sóc cổ vai gáy & xông thảo dược', duration_min: 75, price_vnd: 420000, tags: ['vai-gay', 'van-phong', 'nguoi-nha'], contraindication_codes: ['hypertension', 'heart_disease', 'pregnancy', 'cancer_treatment'], suitable_for: 'Dân văn phòng ngồi lâu, người đau mỏi vai gáy thường xuyên.', cautions: 'Cần bỏ nhiệt nếu huyết áp cao, tim mạch hoặc đang mang thai.' },
  { id: 'srv_bam_huyet_chan', org_id: 'org_anlanh', center_id: 'ctr_thao_moc', slug: 'cham-soc-ban-chan-am-thao-moc', category: 'Massage & Thư giãn', name: 'Ngâm chân thảo mộc & ấn huyệt nhẹ', duration_min: 45, price_vnd: 290000, tags: ['nguoi-cao-tuoi', 'nguoi-nha', 'giac-ngu'], contraindication_codes: ['diabetes', 'cancer_treatment'], suitable_for: 'Người đi lại nhiều, người lớn tuổi ngủ chập chờn.', cautions: 'Người tiểu đường cần giảm nhiệt độ nước.' },
  { id: 'srv_phuc_hoi_di_lai', org_id: 'org_anlanh', center_id: 'ctr_an_khang', slug: 'tap-phuc-hoi-van-dong-1-1', category: 'Phục hồi & Vận động', name: 'Tập phục hồi vận động 1-1', duration_min: 60, price_vnd: 520000, tags: ['sau-dot-quy', 'sau-mo-khop', 'nguoi-cao-tuoi', 'nguoi-nha'], contraindication_codes: ['post_surgery_recent'], suitable_for: 'Người cao tuổi lấy lại độ dẻo dai, phục hồi sau mổ khớp hoặc tai biến giai đoạn ổn định.', cautions: 'Mang theo giấy ra viện hoặc lời dặn bác sĩ.' },
  { id: 'srv_gian_co_lung', org_id: 'org_anlanh', center_id: 'ctr_an_khang', slug: 'gian-co-lung-giam-ap-luc-cot-song', category: 'Phục hồi & Vận động', name: 'Giãn cơ lưng nhẹ nhàng cho người đau mỏi', duration_min: 50, price_vnd: 450000, tags: ['vai-gay', 'van-phong', 'nguoi-cao-tuoi'], contraindication_codes: ['herniated_disc', 'osteoporosis'], suitable_for: 'Người căng cơ lưng, ngồi nhiều, ít vận động.', cautions: 'Tránh bẻ vặn mạnh nếu thoát vị đĩa đệm hoặc loãng xương.' },
  { id: 'srv_massage_da_nong', org_id: 'org_anlanh', center_id: 'ctr_sen_viet', slug: 'thu-gian-toan-than-da-nong', category: 'Massage & Thư giãn', name: 'Thư giãn toàn thân & đá nóng bazan', duration_min: 90, price_vnd: 680000, tags: ['thu-gian', 'giac-ngu'], contraindication_codes: ['hypertension', 'heart_disease', 'pregnancy', 'diabetes', 'cancer_treatment'], suitable_for: 'Người muốn thả lỏng sâu toàn thân, làm ấm cơ thể.', cautions: 'Không dùng đá nóng cho người huyết áp cao, tim mạch, tiểu đường hoặc mang thai.' },
  { id: 'srv_massage_tinh_dau', org_id: 'org_anlanh', center_id: 'ctr_sen_viet', slug: 'thu-gian-tinh-dau-tu-nhien', category: 'Massage & Thư giãn', name: 'Thư giãn toàn thân tinh dầu dịu nhẹ', duration_min: 60, price_vnd: 380000, tags: ['thu-gian', 'nguoi-nha', 'giac-ngu'], contraindication_codes: ['cancer_treatment'], suitable_for: 'Khách thích lực tay nhẹ – vừa, không gian yên tĩnh.', cautions: 'Ghi rõ nếu nhạy cảm mùi hương.' },
  { id: 'srv_me_sau_sinh', org_id: 'org_anlanh', center_id: 'ctr_me_be', slug: 'cham-soc-phuc-hoi-me-sau-sinh', category: 'Chăm sóc Mẹ & Bé', name: 'Chăm sóc phục hồi mẹ sau sinh dịu nhẹ', duration_min: 75, price_vnd: 480000, tags: ['hau-san', 'me-be', 'nguoi-nha'], contraindication_codes: ['post_surgery_recent'], suitable_for: 'Mẹ sau sinh cần thư giãn lưng vai và ngủ ngon hơn.', cautions: 'Mẹ sinh mổ đợi vết mổ ổn định.' },
  { id: 'srv_tam_be', org_id: 'org_anlanh', center_id: 'ctr_me_be', slug: 'tam-be-va-huong-dan-gia-dinh', category: 'Chăm sóc Mẹ & Bé', name: 'Tắm bé dịu nhẹ & hướng dẫn ba mẹ', duration_min: 45, price_vnd: 320000, tags: ['me-be', 'nguoi-nha'], contraindication_codes: [], suitable_for: 'Bé sơ sinh và ba mẹ mới sinh muốn yên tâm thực hành đúng cách.', cautions: 'Báo trước nếu bé vừa tiêm phòng 24h hoặc sốt.' },
];

function loadDb() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '');
    return {
      health_profiles: parsed.health_profiles || [],
      bookings: parsed.bookings || [],
      pain_checkins: parsed.pain_checkins || [],
      users: parsed.users || [],
      sessions: parsed.sessions || [],
      saved_articles: parsed.saved_articles || [],
      ambassadors: parsed.ambassadors || [],
    };
  } catch {
    return { health_profiles: [], bookings: [], pain_checkins: [], users: [], sessions: [], saved_articles: [], ambassadors: [] };
  }
}
function saveDb(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export async function staticApi(path, options = {}) {
  const url = new URL(path, 'https://mulahub.github.io');
  const pathname = url.pathname;
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? (typeof options.body === 'string' ? JSON.parse(options.body) : options.body) : {};
  const db = loadDb();
  const authHeader = (options.headers && (options.headers.authorization || options.headers.Authorization)) || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  let sessionUser = null;
  if (bearer) {
    const th = await hashToken(bearer);
    const ses = db.sessions.find((s) => s.token_hash === th && !s.revoked_at);
    if (ses) sessionUser = db.users.find((u) => u.id === ses.user_id) || null;
  }

  // --- Auth (Static Demo — uses real PBKDF2 Web Crypto in browser localStorage) ---
  if (method === 'POST' && pathname === '/api/auth/register') {
    const fullName = String(body.full_name || '').trim().slice(0, 80);
    const phoneNorm = normalizePhone(body.phone);
    const pinCheck = validatePin(body.pin);
    if (fullName.length < 2) throw new Error('Vui lòng nhập họ tên ít nhất 2 ký tự.');
    if (phoneNorm.length < 9 || phoneNorm.length > 12) throw new Error('Số điện thoại chưa hợp lệ (9–12 chữ số).');
    if (!pinCheck.ok) throw new Error(pinCheck.error);
    if (!body.consent_accepted) throw new Error('Cần tích đồng ý để tạo tài khoản.');
    if (db.users.some((u) => u.phone_norm === phoneNorm)) throw new Error('Số điện thoại này đã đăng ký. Vui lòng chuyển sang Đăng nhập.');
    const salt = randomSaltHex(16);
    const user = {
      id: `usr_${Math.random().toString(36).slice(2, 10)}`,
      phone_norm: phoneNorm,
      full_name: fullName,
      pin_hash: await hashPin(pinCheck.clean, salt),
      pin_salt: salt,
      role: 'customer',
      interests: Array.isArray(body.interests) ? body.interests.slice(0, 6) : [],
    };
    db.users.push(user);
    const token = generateSessionToken();
    db.sessions.push({ token_hash: await hashToken(token), user_id: user.id, revoked_at: null });
    saveDb(db);
    return { ok: true, token, user: { id: user.id, full_name: user.full_name, phone_masked: maskPhone(phoneNorm), role: 'customer', interests: user.interests } };
  }

  if (method === 'POST' && pathname === '/api/auth/login') {
    const phoneNorm = normalizePhone(body.phone);
    const pin = String(body.pin || '').trim();
    const user = db.users.find((u) => u.phone_norm === phoneNorm);
    if (!user || !(await verifyPin(pin, user.pin_salt, user.pin_hash))) {
      throw new Error('Số điện thoại hoặc mã PIN chưa đúng.');
    }
    const token = generateSessionToken();
    db.sessions.push({ token_hash: await hashToken(token), user_id: user.id, revoked_at: null });
    saveDb(db);
    return { ok: true, token, user: { id: user.id, full_name: user.full_name, phone_masked: maskPhone(phoneNorm), role: 'customer', interests: user.interests || [] } };
  }

  if (method === 'GET' && pathname === '/api/auth/me') {
    if (!sessionUser) throw new Error('Chưa đăng nhập.');
    return { ok: true, user: { id: sessionUser.id, full_name: sessionUser.full_name, phone_masked: maskPhone(sessionUser.phone_norm), role: sessionUser.role, interests: sessionUser.interests || [] } };
  }

  if (method === 'POST' && pathname === '/api/auth/logout') {
    if (bearer) {
      const th = await hashToken(bearer);
      const ses = db.sessions.find((s) => s.token_hash === th);
      if (ses) ses.revoked_at = new Date().toISOString();
      saveDb(db);
    }
    return { ok: true, logged_out: true };
  }

  if (method === 'POST' && pathname === '/api/auth/change-pin') {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập trước khi đổi mã PIN.');
    const newCheck = validatePin(body.new_pin);
    if (!newCheck.ok) throw new Error(newCheck.error);
    if (!(await verifyPin(String(body.old_pin || ''), sessionUser.pin_salt, sessionUser.pin_hash))) {
      throw new Error('Mã PIN hiện tại chưa đúng.');
    }
    const salt = randomSaltHex(16);
    sessionUser.pin_salt = salt;
    sessionUser.pin_hash = await hashPin(newCheck.clean, salt);
    db.sessions.forEach((s) => { if (s.user_id === sessionUser.id) s.revoked_at = new Date().toISOString(); });
    const freshToken = generateSessionToken();
    db.sessions.push({ token_hash: await hashToken(freshToken), user_id: sessionUser.id, revoked_at: null });
    saveDb(db);
    return { ok: true, token: freshToken };
  }

  if (method === 'POST' && pathname === '/api/auth/reset-request') {
    return { ok: true, message: 'Bản demo tĩnh: yêu cầu đặt lại PIN đã ghi nhận. Trên bản thật, mã 6 số sẽ gửi qua SMS/Zalo hoặc đội hỗ trợ.' };
  }

  if (method === 'POST' && pathname === '/api/auth/reset-confirm') {
    throw new Error('Bản demo tĩnh không gửi SMS/Zalo thật. Tính năng xác thực mã 6 số hoạt động đầy đủ trên backend D1.');
  }

  // --- KTV / Ambassador / Admin (Static Demo Preview) ---
  if (method === 'GET' && pathname === '/api/ktv/bookings') {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập.');
    return {
      ok: true,
      bookings: db.bookings.map((b) => ({
        id: b.id, code: b.code, status: b.status, slot_date: b.slot_date, slot_time: b.slot_time,
        duration_min: b.duration_min, center_name: b.center_name, service_name: b.service_name,
        for_who: b.for_who, for_label: b.for_label, guest_name: b.guest_name,
        preferences_snapshot: b.preferences_snapshot || {}, health_warnings: b.health_warnings || [],
      })),
    };
  }
  const ktvMatch = pathname.match(/^\/api\/ktv\/bookings\/([^/]+)\/status$/);
  if (method === 'POST' && ktvMatch) {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập.');
    const b = db.bookings.find((x) => x.id === ktvMatch[1]);
    if (!b) throw new Error('Không tìm thấy ca.');
    if (body.status === 'STOPPED_UNSAFE' && String(body.summary || '').trim().length < 5) {
      throw new Error('Vui lòng ghi rõ lý do dừng an toàn (ít nhất 5 ký tự).');
    }
    b.status = body.status;
    if (body.summary) b.session_summary = String(body.summary).trim();
    saveDb(db);
    return { ok: true, id: b.id, status: b.status };
  }
  if (method === 'GET' && pathname === '/api/ambassador/dashboard') {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập.');
    const prof = db.ambassadors.find((a) => a.user_id === sessionUser.id);
    if (!prof) return { ok: true, enrolled: false };
    return {
      ok: true, enrolled: true, profile: prof,
      summary: summarizeAmbassadorLedger([]),
      share_text: buildAmbassadorShareMessage(prof.display_name, prof.ref_code),
      events: [],
    };
  }
  if (method === 'POST' && pathname === '/api/ambassador/enroll') {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập.');
    if (!body.consent_accepted) throw new Error('Cần xác nhận đồng ý quy tắc 1 tầng minh bạch.');
    let prof = db.ambassadors.find((a) => a.user_id === sessionUser.id);
    if (!prof) {
      prof = { user_id: sessionUser.id, ref_code: generateRefCode(sessionUser.full_name, sessionUser.id), display_name: sessionUser.full_name, opt_in_public: !!body.opt_in_public };
      db.ambassadors.push(prof);
      saveDb(db);
    }
    return { ok: true, enrolled: true, profile: prof, share_text: buildAmbassadorShareMessage(prof.display_name, prof.ref_code) };
  }
  if (method === 'GET' && pathname === '/api/admin/overview') {
    if (!sessionUser) throw new Error('Vui lòng đăng nhập.');
    return {
      ok: true,
      stats: {
        pending: db.bookings.filter((b) => b.status === 'PENDING_CONFIRM').length,
        confirmed: db.bookings.filter((b) => b.status === 'CONFIRMED').length,
        completed: db.bookings.filter((b) => b.status === 'COMPLETED').length,
        stopped_unsafe: db.bookings.filter((b) => b.status === 'STOPPED_UNSAFE').length,
      },
      bookings: db.bookings.map((b) => ({
        id: b.id, code: b.code, status: b.status, slot_date: b.slot_date, slot_time: b.slot_time,
        center_name: b.center_name, service_name: b.service_name, guest_name: b.guest_name,
        guest_phone_masked: maskPhone(b.guest_phone), price_vnd: b.price_vnd,
        ktv_name: 'Chưa phân công', has_safety_warning: (b.health_warnings || []).length > 0,
      })),
      audit_logs: [],
    };
  }

  // --- Personalized Feed ---
  if (method === 'GET' && pathname === '/api/feed') {
    const interestsParam = (url.searchParams.get('topics') || '').split(',').map((s) => s.trim()).filter(Boolean);
    const interests = sessionUser ? (interestsParam.length ? interestsParam : (sessionUser.interests || [])) : interestsParam;
    const conditions = db.health_profiles.flatMap((h) => h.conditions || []);
    return { ok: true, topics: FEED_TOPICS, selected_topics: interests, articles: rankArticlesForUser({ interests, conditions, savedIds: db.saved_articles }) };
  }

  if (method === 'POST' && pathname === '/api/feed/interests') {
    if (sessionUser) {
      sessionUser.interests = Array.isArray(body.topics) ? body.topics.slice(0, 6) : [];
      saveDb(db);
    }
    return { ok: true, topics: body.topics || [] };
  }

  if (method === 'POST' && pathname === '/api/feed/save') {
    const id = String(body.article_id || '');
    const idx = db.saved_articles.indexOf(id);
    let isSaved = false;
    if (idx >= 0) db.saved_articles.splice(idx, 1);
    else { db.saved_articles.push(id); isSaved = true; }
    saveDb(db);
    return { ok: true, article_id: id, is_saved: isSaved };
  }

  if (method === 'GET' && pathname === '/api/bootstrap') {
    return {
      ok: true,
      org: ORG,
      conditions: CONDITIONS,
      quick_needs: QUICK_NEEDS,
      self_care_library: DEMO_SELF_CARE_LIBRARY,
      dates: buildUpcomingDates(),
      centers: CENTERS,
      services: SERVICES,
      health_profiles: db.health_profiles,
    };
  }

  if (method === 'GET' && pathname === '/api/slots') {
    const centerId = url.searchParams.get('center_id') || '';
    const date = url.searchParams.get('date') || buildUpcomingDates()[0].date;
    const center = CENTERS.find((c) => c.id === centerId);
    if (!center) throw new Error('Không tìm thấy cơ sở.');
    const bookedTimes = db.bookings
      .filter((b) => b.center_id === centerId && b.slot_date === date && ['PENDING_CONFIRM', 'CONFIRMED', 'CHECKED_IN'].includes(b.status))
      .map((b) => b.slot_time);
    return { ok: true, ...computeSlots({ date, openTime: center.open_time, closeTime: center.close_time, bookedTimes }) };
  }

  if (method === 'POST' && pathname === '/api/health-profile') {
    if (!body.consent_sensitive) throw new Error('Cần xác nhận đồng ý trước khi lưu lưu ý sức khoẻ.');
    const targetType = body.target_type === 'family' ? 'family' : 'self';
    const rec = {
      id: `hp_${targetType}`,
      target_type: targetType,
      display_label: String(body.display_label || (targetType === 'family' ? 'Người nhà' : 'Bản thân')).slice(0, 80),
      conditions: Array.isArray(body.conditions) ? body.conditions : [],
      medications: String(body.medications || '').slice(0, 300),
      allergies: String(body.allergies || '').slice(0, 300),
      therapist_note: String(body.therapist_note || '').slice(0, 400),
      consent_sensitive_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    const idx = db.health_profiles.findIndex((h) => h.target_type === targetType);
    if (idx >= 0) db.health_profiles[idx] = rec; else db.health_profiles.push(rec);
    saveDb(db);
    return { ok: true, ...rec };
  }

  if (method === 'GET' && pathname === '/api/bookings') {
    return {
      ok: true,
      bookings: db.bookings.map((b) => ({
        id: b.id, code: b.code, status: b.status,
        center_id: b.center_id, center_name: b.center_name, center_phone: b.center_phone,
        center_zalo: b.center_zalo, center_address: b.center_address, center_ward: b.center_ward,
        center_province: b.center_province, center_map: b.center_map,
        service_id: b.service_id, service_name: b.service_name,
        for_who: b.for_who, for_label: b.for_label, guest_name: b.guest_name,
        guest_phone_masked: maskPhone(b.guest_phone),
        slot_date: b.slot_date, slot_time: b.slot_time, duration_min: b.duration_min,
        price_vnd: b.price_vnd, preferences_snapshot: b.preferences_snapshot,
        health_warnings: b.health_warnings, created_at: b.created_at,
      })).reverse(),
    };
  }

  if (method === 'POST' && pathname === '/api/bookings') {
    const check = validateBookingInput(body);
    if (!check.ok) throw new Error(check.errors[0]);
    const center = CENTERS.find((c) => c.id === body.center_id);
    const service = SERVICES.find((s) => s.id === body.service_id && s.center_id === body.center_id);
    if (!center || !service) throw new Error('Cơ sở hoặc dịch vụ không khớp.');
    const bookedTimes = db.bookings
      .filter((b) => b.center_id === center.id && b.slot_date === body.slot_date && ['PENDING_CONFIRM', 'CONFIRMED', 'CHECKED_IN'].includes(b.status))
      .map((b) => b.slot_time);
    const slotInfo = computeSlots({ date: body.slot_date, openTime: center.open_time, closeTime: center.close_time, bookedTimes });
    const chosen = slotInfo.slots.find((s) => s.time === body.slot_time);
    if (!chosen || chosen.status !== 'available') throw new Error('Khung giờ này đã qua hoặc vừa có người đặt.');
    const forWho = body.for_who === 'family' ? 'family' : 'self';
    const hp = db.health_profiles.find((h) => h.target_type === forWho);
    const contra = evaluateContraindications(hp?.conditions || [], service.contraindication_codes || []);
    const nowIso = new Date().toISOString();
    const rec = {
      id: `bk_${Math.random().toString(36).slice(2, 10)}`,
      code: generateBookingCode(nowIso),
      status: 'PENDING_CONFIRM',
      center_id: center.id, center_name: center.name, center_phone: center.phone,
      center_zalo: center.zalo_url, center_address: center.address, center_ward: center.ward, center_province: center.province, center_map: center.map_url,
      service_id: service.id, service_name: service.name,
      for_who: forWho, for_label: body.for_label || (forWho === 'family' ? 'Người nhà' : 'Bản thân'),
      guest_name: check.cleanName, guest_phone: check.cleanPhone,
      guest_phone_masked: maskPhone(check.cleanPhone),
      slot_date: body.slot_date, slot_time: body.slot_time, duration_min: service.duration_min, price_vnd: service.price_vnd,
      preferences_snapshot: body.preferences || {}, health_warnings: contra.matched, created_at: nowIso,
    };
    db.bookings.push(rec);
    saveDb(db);
    return { ok: true, booking: { ...rec, guest_phone: undefined } };
  }

  const m = pathname.match(/^\/api\/bookings\/([^/]+)\/status$/);
  if (method === 'PATCH' && m) {
    const b = db.bookings.find((x) => x.id === m[1]);
    if (!b) throw new Error('Không tìm thấy lịch hẹn.');
    if (!['CANCELLED_BY_GUEST', 'RESCHEDULE_REQUESTED'].includes(body.status)) throw new Error('Không có quyền chuyển trạng thái này.');
    if (!canTransitionBooking(b.status, body.status)) throw new Error('Không thể chuyển trạng thái lịch hẹn này.');
    b.status = body.status;
    saveDb(db);
    return { ok: true, id: b.id, status: b.status };
  }

  if (method === 'GET' && pathname === '/api/progress') {
    const demoOn = url.searchParams.get('demo') === '1';
    return {
      ok: true,
      checkins: db.pain_checkins.map((r) => ({ ...r, label: painLevelLabel(r.score) })),
      demo: demoOn ? buildDemoProgressBundle() : null,
    };
  }

  if (method === 'POST' && pathname === '/api/checkins') {
    const score = Number(body.score);
    if (!Number.isFinite(score) || score < 0 || score > 10) throw new Error('Mức đau phải từ 0 đến 10.');
    const rec = {
      id: `ci_${Math.random().toString(36).slice(2, 10)}`,
      for_who: body.for_who === 'family' ? 'family' : 'self',
      person_label: body.for_who === 'family' ? 'Người nhà' : 'Bản thân',
      score,
      label: painLevelLabel(score),
      note: String(body.note || '').slice(0, 200),
      recorded_at: new Date().toISOString(),
    };
    db.pain_checkins.push(rec);
    saveDb(db);
    return { ok: true, checkin: rec };
  }

  if (method === 'GET' && pathname === '/api/privacy/export') {
    return { ok: true, exported_at: new Date().toISOString(), ...db };
  }

  if (method === 'DELETE' && pathname === '/api/privacy/reset') {
    saveDb({ health_profiles: [], bookings: [], pain_checkins: [] });
    return { ok: true, deleted: true };
  }

  throw new Error('Đường dẫn không tồn tại.');
}
