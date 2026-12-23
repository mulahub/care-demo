// Domain Service: Role-Based Access Control (1 Identity -> Multiple Roles, MULA-STD-02 §6)
// Strictly 1-tier transparent referral rules (zero MLM / upline logic).

export const STAFF_ALLOWED_BOOKING_STATUS = new Set([
  'CONFIRMED',
  'CHECKED_IN',
  'COMPLETED',
  'STOPPED_UNSAFE',
  'CANCELLED_BY_CENTER',
]);

export const GUEST_ALLOWED_BOOKING_STATUS = new Set([
  'CANCELLED_BY_GUEST',
  'RESCHEDULE_REQUESTED',
]);

export function hasRole(roles = [], targetRole) {
  return (roles || []).includes(targetRole);
}

export function generateRefCode(name = '', seed = '') {
  const clean = String(name || 'AL')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 5) || 'AL';
  let hash = 0;
  const src = `${clean}:${seed || Date.now()}`;
  for (let i = 0; i < src.length; i++) hash = (hash * 31 + src.charCodeAt(i)) >>> 0;
  const num = String(1000 + (hash % 9000));
  return `${clean}-${num}`;
}

export function summarizeAmbassadorLedger(events = [], periodMonth = '') {
  const filtered = periodMonth ? events.filter((e) => e.period_month === periodMonth) : events;
  const reconciled = filtered.filter((e) => e.status === 'RECONCILED');
  const pendingCount = filtered.filter((e) => e.status === 'PENDING').length;
  const reconciledAmount = reconciled.reduce((sum, e) => sum + (Number(e.amount_vnd) || 0), 0);
  return {
    period_month: periodMonth || 'Tất cả kỳ',
    has_reconciled: reconciled.length > 0,
    reconciled_count: reconciled.length,
    reconciled_amount_vnd: reconciledAmount,
    pending_count: pendingCount,
  };
}

export function buildAmbassadorShareMessage(displayName, refCode, baseUrl = 'https://mulahub.github.io/care-demo/gioi-thieu.html') {
  const link = `${baseUrl}?ref=${encodeURIComponent(refCode)}`;
  return [
    `Gửi bạn đường dẫn đặt lịch chăm sóc sức khoẻ & dưỡng sinh nhẹ nhàng (AnLành Care):`,
    link,
    `• Giới thiệu bởi: ${displayName} (mã ${refCode})`,
    `• Xem cơ sở miễn phí, đặt trong 1 phút, thanh toán trực tiếp tại cơ sở.`,
  ].join('\n');
}
