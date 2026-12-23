// Domain Service: Booking Rules, State Machine, PII Masking & Share Formatting (P-01: services/)

export const VALID_BOOKING_TRANSITIONS = {
  PENDING_CONFIRM: ['CONFIRMED', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_GUEST', 'CANCELLED_BY_CENTER'],
  CONFIRMED: ['CHECKED_IN', 'RESCHEDULE_REQUESTED', 'CANCELLED_BY_GUEST', 'CANCELLED_BY_CENTER'],
  RESCHEDULE_REQUESTED: ['CONFIRMED', 'CANCELLED_BY_GUEST', 'CANCELLED_BY_CENTER'],
  CHECKED_IN: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED_BY_GUEST: [],
  CANCELLED_BY_CENTER: [],
};

export function maskPhone(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 7) return '***';
  return `${digits.slice(0, 3)}****${digits.slice(-3)}`;
}

export function formatVnd(amount) {
  return `${new Intl.NumberFormat('vi-VN').format(Number(amount) || 0)}đ`;
}

export function validateBookingInput(input = {}) {
  const errors = [];
  const name = String(input.guest_name || '').trim();
  const phone = String(input.guest_phone || '').replace(/[^\d+]/g, '');
  if (!input.center_id) errors.push('Chưa chọn cơ sở.');
  if (!input.service_id) errors.push('Chưa chọn dịch vụ.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(input.slot_date || ''))) errors.push('Ngày hẹn chưa đúng.');
  if (!/^\d{2}:\d{2}$/.test(String(input.slot_time || ''))) errors.push('Giờ hẹn chưa đúng.');
  if (name.length < 2) errors.push('Vui lòng nhập họ tên ít nhất 2 ký tự.');
  const digitLen = phone.replace(/\D/g, '').length;
  if (digitLen < 9 || digitLen > 12) errors.push('Số điện thoại chưa hợp lệ (9–12 chữ số).');
  if (!input.consent_accepted) errors.push('Cần tích đồng ý để hệ thống lưu thông tin lịch hẹn.');
  return { ok: errors.length === 0, errors, cleanName: name, cleanPhone: phone };
}

export function canTransitionBooking(fromState, toState) {
  return (VALID_BOOKING_TRANSITIONS[fromState] || []).includes(toState);
}

export function generateBookingCode(seed = '') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'AL-';
  const src = String(seed || Date.now().toString(36)) + Math.random().toString(36).slice(2);
  let hash = 0;
  for (let i = 0; i < src.length; i++) hash = (hash * 31 + src.charCodeAt(i)) >>> 0;
  for (let i = 0; i < 6; i++) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    out += chars[hash % chars.length];
  }
  return out;
}

export function buildZaloShareText(booking, center, service) {
  const who = booking.for_who === 'family' ? `Cho người nhà (${booking.for_label})` : 'Cho bản thân';
  const lines = [
    `[AnLành Care] Lịch hẹn ${booking.code}`,
    `• Dịch vụ: ${service?.name || ''}`,
    `• Cơ sở: ${center?.name || ''}`,
    `• Địa chỉ: ${center?.address || ''}, ${center?.ward || ''}, ${center?.province || ''}`,
    `• Thời gian: ${booking.slot_time} ngày ${booking.slot_date} (${who})`,
    `• Chi phí dự kiến: ${formatVnd(booking.price_vnd)} (thanh toán tại cơ sở)`,
    `• Gọi/Zalo cơ sở: ${center?.phone || ''}`,
  ];
  const warns = booking.health_warnings || [];
  if (warns.length > 0) lines.push(`• Lưu ý an toàn: ${warns.map((w) => w.label).join(', ')}`);
  return lines.join('\n');
}
