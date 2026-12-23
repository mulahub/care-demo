// Domain Service: Vietnam Timezone Dates & 3-State Slot Engine (P-01: services/)

export function getVietnamNowParts(nowDate = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(nowDate).map((p) => [p.type, p.value]));
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function buildUpcomingDates(nowDate = new Date(), count = 6) {
  const vnNow = getVietnamNowParts(nowDate);
  const [y, m, d] = vnNow.date.split('-').map(Number);
  const weekdays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const out = [];
  for (let i = 0; i < count; i++) {
    const dt = new Date(Date.UTC(y, m - 1, d + i));
    const iso = dt.toISOString().slice(0, 10);
    out.push({
      date: iso,
      day_label: i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : weekdays[dt.getUTCDay()],
      short_date: `${String(dt.getUTCDate()).padStart(2, '0')}/${String(dt.getUTCMonth() + 1).padStart(2, '0')}`,
    });
  }
  return out;
}

export function computeSlots({ date, openTime = '08:00', closeTime = '20:00', bookedTimes = [], nowDate = new Date() }) {
  const parseMin = (hhmm) => {
    const [h, m] = String(hhmm).split(':').map(Number);
    return h * 60 + (m || 0);
  };
  const startMin = parseMin(openTime);
  const endMin = parseMin(closeTime);
  const vnNow = getVietnamNowParts(nowDate);
  const bookedSet = new Set(bookedTimes);
  const slots = [];
  for (let min = startMin; min < endMin; min += 60) {
    const time = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
    let status = 'available';
    let reason = 'Còn trống';
    if (date < vnNow.date || (date === vnNow.date && min <= vnNow.minutes + 15)) {
      status = 'past';
      reason = 'Đã qua giờ';
    } else if (bookedSet.has(time)) {
      status = 'booked';
      reason = 'Đã kín';
    }
    slots.push({ time, status, reason });
  }
  return { date, slots, next_available: slots.find((s) => s.status === 'available')?.time || null };
}
