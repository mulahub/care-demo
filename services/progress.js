// Domain Service: Self-care Library, Pain Check-in Labels & Demo Bundle (P-01: services/)

export const DEMO_SELF_CARE_LIBRARY = [
  {
    id: 'sc_thao_long_vai',
    title: 'Thả lỏng cổ vai gáy 3 phút',
    duration_label: '3 phút · Không dụng cụ',
    suitable: 'Làm được ngay tại ghế văn phòng hoặc ở nhà.',
    steps: [
      'Ngồi thẳng, hai vai hạ lỏng xuống xa tai.',
      'Hít vào chậm 4 nhịp, nâng nhẹ vai lên rồi thở ra buông lỏng 6 nhịp.',
      'Nghiêng đầu sang phải 15 giây, đổi bên trái 15 giây (không ấn mạnh bằng tay).',
    ],
  },
  {
    id: 'sc_tho_de_ngu',
    title: 'Thở chậm dễ vào giấc ngủ',
    duration_label: '4 phút · Trước giờ ngủ',
    suitable: 'Người khó ngủ, hay tỉnh giấc giữa đêm.',
    steps: [
      'Đặt một tay lên bụng, tắt đèn mạnh và để điện thoại xa tầm tay.',
      'Hít mũi 4 giây cho bụng phồng nhẹ.',
      'Thở miệng thật êm 6–8 giây, lặp lại 8 vòng.',
    ],
  },
  {
    id: 'sc_goi_chan_nhe',
    title: 'Xoay cổ chân ấm người buổi sáng',
    duration_label: '2 phút · Người lớn tuổi',
    suitable: 'Giúp chân bớt tê mỏi sau khi ngủ dậy.',
    steps: [
      'Ngồi vững trên giường hoặc ghế có tựa lưng.',
      'Xoay tròn chậm cổ chân theo chiều kim đồng hồ 8 vòng rồi đổi chiều.',
      'Co duỗi nhẹ các ngón chân 10 lần trước khi đứng lên từ từ.',
    ],
  },
  {
    id: 'sc_mon_canh_nhe',
    title: 'Gợi ý bữa nhẹ: Canh hạt sen nấu củ quả',
    duration_label: 'Bữa tối dễ tiêu',
    suitable: 'Nhẹ bụng buổi tối, hợp cho cả ông bà và người đi làm về muộn.',
    steps: [
      'Hầm mềm hạt sen tươi với cà rốt, bí đỏ cắt vừa ăn.',
      'Nêm nhạt, ít dầu mỡ, dùng ấm trước giờ ngủ ít nhất 2 tiếng.',
      'Nếu có bệnh nền đặc biệt, ưu tiên theo chế độ dinh dưỡng của bác sĩ.',
    ],
  },
];

export function painLevelLabel(score) {
  const n = Number(score);
  if (n <= 1) return 'Rất dễ chịu, sinh hoạt bình thường';
  if (n <= 3) return 'Đau nhẹ, chưa ảnh hưởng nhiều';
  if (n <= 5) return 'Đau vừa, cần nghỉ ngơi và giãn nhẹ';
  if (n <= 7) return 'Đau khá rõ, hạn chế vận động';
  return 'Đau nhiều — nên nghỉ ngơi và hỏi ý kiến bác sĩ';
}

export function buildDemoProgressBundle() {
  return {
    is_demo: true,
    person_label: 'Ông Minh (mẫu minh họa · 72 tuổi)',
    program_title: 'Phục hồi vận động nhẹ · Buổi 6/10',
    next_tip: 'Đi bộ chậm 10 phút sau bữa sáng ấm, nghỉ ngay khi hơi mỏi.',
    family_group: ['Minh', 'Hương (con gái)'],
    checkins: [
      { id: 'demo_1', score: 8, note: 'Mới bắt đầu, vai cứng nhiều', recorded_at: '2026-11-12T08:00:00+07:00' },
      { id: 'demo_2', score: 6, note: 'Đỡ mỏi hơn sau 2 buổi', recorded_at: '2026-11-26T08:00:00+07:00' },
      { id: 'demo_3', score: 5, note: 'Ngủ sâu hơn được 5 tiếng', recorded_at: '2026-12-08T08:00:00+07:00' },
      { id: 'demo_4', score: 3, note: 'Dễ chịu, xoay cổ vai nhẹ hơn', recorded_at: '2026-12-20T08:00:00+07:00' },
    ],
  };
}
