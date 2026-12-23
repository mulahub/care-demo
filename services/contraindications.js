// Domain Service: Health Conditions & Contraindication Safety Engine (P-01: services/)

export const CONDITIONS = [
  { code: 'hypertension', label: 'Huyết áp cao', warn: 'Tránh trị liệu nhiệt cao, xông nóng và đá nóng. Đề nghị làm nhẹ, theo dõi chóng mặt.' },
  { code: 'heart_disease', label: 'Bệnh tim mạch', warn: 'Tránh xông hơi nóng và đá nóng; cần trao đổi bác sĩ trước khi ấn sâu.' },
  { code: 'diabetes', label: 'Tiểu đường', warn: 'Cẩn thận nhiệt độ nước/đá nóng và vùng da bàn chân để tránh bỏng hoặc trầy.' },
  { code: 'osteoporosis', label: 'Loãng xương', warn: 'Chỉ dùng lực rất nhẹ, tuyệt đối không bẻ khớp hay ấn mạnh vùng cột sống.' },
  { code: 'herniated_disc', label: 'Thoát vị đĩa đệm', warn: 'Tránh bẻ vặn cột sống mạnh; ưu tiên kéo giãn nhẹ theo hướng dẫn an toàn.' },
  { code: 'pregnancy', label: 'Đang mang thai', warn: 'Tránh xông nóng, đá nóng, tinh dầu mạnh và ấn huyệt vùng thắt lưng – cổ chân.' },
  { code: 'post_surgery_recent', label: 'Mới phẫu thuật (<6 tuần)', warn: 'Tránh tác động lên vùng mổ, báo rõ vị trí và lời dặn bác sĩ cho kỹ thuật viên.' },
  { code: 'cancer_treatment', label: 'Đang điều trị ung thư', warn: 'Chỉ thư giãn siêu nhẹ khi có sự đồng ý của bác sĩ điều trị; tránh nhiệt sâu.' },
];

export const CONDITION_MAP = Object.fromEntries(CONDITIONS.map((c) => [c.code, c]));

export const QUICK_NEEDS = [
  { code: 'nguoi-cao-tuoi', label: 'Người cao tuổi' },
  { code: 'sau-dot-quy', label: 'Sau đột quỵ' },
  { code: 'sau-mo-khop', label: 'Sau mổ khớp' },
  { code: 'vai-gay', label: 'Đau mỏi vai gáy' },
  { code: 'giac-ngu', label: 'Khó ngủ / căng thẳng' },
  { code: 'hau-san', label: 'Mẹ sau sinh' },
];

export function evaluateContraindications(userConditions = [], serviceContraCodes = []) {
  const matched = [];
  const generalNotes = [];
  const contraSet = new Set(serviceContraCodes || []);
  for (const code of userConditions || []) {
    const info = CONDITION_MAP[code];
    if (!info) continue;
    if (contraSet.has(code)) {
      matched.push({ code, label: info.label, warn: info.warn, level: 'caution' });
    } else {
      generalNotes.push({ code, label: info.label, warn: info.warn, level: 'info' });
    }
  }
  return {
    has_caution: matched.length > 0,
    matched,
    general_notes: generalNotes,
    headline: matched.length > 0
      ? `Cần lưu ý trước khi đặt (${matched.map((m) => m.label).join(', ')})`
      : generalNotes.length > 0
        ? 'Đã đính kèm lưu ý sức khoẻ để kỹ thuật viên phục vụ nhẹ nhàng'
        : '',
  };
}
