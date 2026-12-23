// Domain Service: Curated Vietnamese Wellness News & Transparent Personalization Engine (zero fake history)

export const FEED_TOPICS = [
  { code: 'vai-gay', label: 'Cổ vai gáy' },
  { code: 'giac-ngu', label: 'Ngủ ngon' },
  { code: 'nguoi-cao-tuoi', label: 'Chăm bố mẹ' },
  { code: 'phuc-hoi', label: 'Phục hồi vận động' },
  { code: 'me-be', label: 'Mẹ & Bé' },
  { code: 'dinh-duong', label: 'Dinh dưỡng nhẹ' },
];

export const ARTICLES = [
  {
    id: 'art_vai_gay_10phut',
    topic: 'vai-gay',
    title: '5 thói quen ngồi làm việc giúp cổ vai gáy bớt căng mỗi chiều',
    summary: 'Chỉ cần đổi vị trí màn hình ngang tầm mắt và nghỉ mắt 2 phút sau mỗi giờ, vai gáy giảm mỏi thấy rõ.',
    read_min: 3,
    tags: ['vai-gay', 'giac-ngu'],
    condition_hints: ['herniated_disc'],
    published_at: '2026-12-20',
    points: [
      'Đặt cạnh trên màn hình ngang tầm mắt để đầu không cúi về trước.',
      'Đặt hai bàn chân chạm sàn vững, lưng tựa ghế thay vì gù vai.',
      'Mỗi 60 phút đứng dậy vươn nhẹ và thở chậm 5 nhịp.',
      'Nếu đang thoát vị đĩa đệm, tuyệt đối không tự bẻ cổ kêu rắc.',
    ],
  },
  {
    id: 'art_ngu_ngon_tuoi_trung_nien',
    topic: 'giac-ngu',
    title: 'Vì sao người lớn tuổi hay tỉnh giấc lúc 2–3 giờ sáng?',
    summary: 'Hiểu đúng nhịp ngủ tự nhiên để chỉnh ánh sáng phòng, giờ uống trà và bữa tối nhẹ nhàng hơn.',
    read_min: 4,
    tags: ['giac-ngu', 'nguoi-cao-tuoi'],
    condition_hints: ['hypertension'],
    published_at: '2026-12-19',
    points: [
      'Tránh ánh sáng xanh mạnh (TV, điện thoại) 45 phút trước khi ngủ.',
      'Hạn chế uống nhiều nước sát giờ ngủ nếu hay thức dậy đi vệ sinh.',
      'Ngâm chân nước ấm nhẹ (không quá nóng) giúp cơ thể dễ thả lỏng.',
      'Người tiểu đường hoặc huyết áp cao nên kiểm tra độ ấm nước bằng cổ tay trước.',
    ],
  },
  {
    id: 'art_cham_bo_me_sau_tai_bien',
    topic: 'nguoi-cao-tuoi',
    title: 'Đặt buổi chăm sóc cho bố mẹ: 4 điều con cái nên ghi chú trước',
    summary: 'Giúp kỹ thuật viên hiểu rõ thuốc đang dùng, vùng cần tránh và sở thích để bố mẹ yên tâm ngay buổi đầu.',
    read_min: 3,
    tags: ['nguoi-cao-tuoi', 'phuc-hoi'],
    condition_hints: ['hypertension', 'heart_disease', 'diabetes', 'osteoporosis'],
    published_at: '2026-12-18',
    points: [
      'Ghi rõ bệnh nền (huyết áp, tim mạch, loãng xương) trong Hồ sơ sức khoẻ.',
      'Báo trước nếu bố mẹ đi lại chậm để cơ sở sắp phòng tầng trệt có tay vịn.',
      'Nhắc cơ sở giữ lực tay nhẹ – vừa và bỏ bước xông nóng khi cần.',
      'Gửi lại lịch hẹn qua Zalo cho cả gia đình để tiện đưa đón đúng giờ.',
    ],
  },
  {
    id: 'art_da_nong_khi_nao_nen_tranh',
    topic: 'phuc-hoi',
    title: 'Massage đá nóng và xông thảo dược: ai nên làm, ai cần tránh?',
    summary: 'Không phải liệu trình thư giãn nào cũng hợp với tất cả mọi người. Đọc nhanh trước khi đặt buổi.',
    read_min: 3,
    tags: ['phuc-hoi', 'vai-gay', 'nguoi-cao-tuoi'],
    condition_hints: ['hypertension', 'heart_disease', 'pregnancy', 'diabetes'],
    published_at: '2026-12-17',
    points: [
      'Nhiệt ấm hợp với người lạnh tay chân, căng cơ nhẹ và huyết áp ổn định.',
      'Nên tránh xông nóng/đá nóng khi huyết áp cao, bệnh tim mạch hoặc đang mang thai.',
      'Người tiểu đường cần đặc biệt cẩn trọng tránh bỏng nhiệt ở bàn chân.',
      'Luôn trao đổi thẳng với kỹ thuật viên nếu thấy chóng mặt hoặc khó thở.',
    ],
  },
  {
    id: 'art_me_sau_sinh_nghi_ngoi',
    topic: 'me-be',
    title: 'Mẹ sau sinh muốn phục hồi lưng vai: bắt đầu từ bao giờ là an toàn?',
    summary: 'Những lưu ý dịu nhẹ giúp mẹ ngủ sâu hơn, bớt đau lưng khi bế bé mà không ảnh hưởng vết mổ.',
    read_min: 4,
    tags: ['me-be', 'giac-ngu', 'vai-gay'],
    condition_hints: ['post_surgery_recent', 'pregnancy'],
    published_at: '2026-12-16',
    points: [
      'Sinh thường thường có thể thư giãn nhẹ sau vài tuần khi cơ thể ổn định.',
      'Sinh mổ cần đợi vết mổ lành hẳn và hỏi ý kiến bác sĩ sản khoa trước.',
      'Ưu tiên mùi tinh dầu thật dịu hoặc không mùi khi chăm bé sơ sinh.',
      'Bế bé đúng tư thế có gối đỡ khuỷu tay để giảm tải cho cổ vai.',
    ],
  },
  {
    id: 'art_bua_toi_nhe_cho_ca_nha',
    topic: 'dinh-duong',
    title: '3 món canh Việt nhẹ bụng giúp cả nhà ngủ ngon hơn',
    summary: 'Gợi ý nguyên liệu dễ mua ở chợ gần nhà, nêm nhạt vừa ăn cho cả ông bà và người đi làm về muộn.',
    read_min: 3,
    tags: ['dinh-duong', 'giac-ngu', 'nguoi-cao-tuoi'],
    condition_hints: ['diabetes'],
    published_at: '2026-12-15',
    points: [
      'Canh hạt sen tươi nấu bí đỏ: mềm, dễ tiêu, ít dầu mỡ.',
      'Canh rau ngót nấu thịt băm nêm nhạt: thanh mát buổi tối.',
      'Cháo yến mạch hạt sen dùng ấm nhẹ cho người lớn tuổi.',
      'Người tiểu đường hoặc đang ăn kiêng nên cân lượng tinh bột theo lời dặn bác sĩ.',
    ],
  },
];

export function rankArticlesForUser({ interests = [], conditions = [], savedIds = [] } = {}) {
  const interestSet = new Set(interests || []);
  const condSet = new Set(conditions || []);
  const savedSet = new Set(savedIds || []);

  return ARTICLES.map((art) => {
    let score = 0;
    const reasons = [];
    const matchedTopics = art.tags.filter((t) => interestSet.has(t));
    if (matchedTopics.length > 0) {
      score += matchedTopics.length * 10;
      reasons.push('Hợp với chủ đề bạn chọn');
    }
    const matchedConds = art.condition_hints.filter((c) => condSet.has(c));
    if (matchedConds.length > 0) {
      score += matchedConds.length * 6;
      reasons.push('Liên quan lưu ý sức khoẻ của bạn');
    }
    if (savedSet.has(art.id)) score += 1;
    return {
      ...art,
      is_saved: savedSet.has(art.id),
      match_score: score,
      match_reason: reasons.length ? reasons[0] : 'Bài viết chọn lọc chung',
      is_personalized: reasons.length > 0,
    };
  }).sort((a, b) => (b.match_score - a.match_score) || b.published_at.localeCompare(a.published_at));
}
