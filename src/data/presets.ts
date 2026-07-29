import { ColorTheme, EmailTemplateConfig } from '../types';

export const COLOR_PRESETS: ColorTheme[] = [
  {
    name: 'Xanh Rừng Trầm (Deep Forest)',
    primary: '#0F4C3A',
    primaryHover: '#0A382A',
    accent: '#22C55E',
    background: '#EEF4F1',
    cardBg: '#FFFFFF',
    textMain: '#1A2E26',
    textMuted: '#527063',
    inputBg: '#F7FAF8',
    inputBorder: '#D1E0D9',
  },
  {
    name: 'Xanh Ngọc Lục Bảo (Emerald Premium)',
    primary: '#064E3B',
    primaryHover: '#022C22',
    accent: '#34D399',
    background: '#ECFDF5',
    cardBg: '#FFFFFF',
    textMain: '#062C22',
    textMuted: '#4B7B6E',
    inputBg: '#F0FDF4',
    inputBorder: '#A7F3D0',
  },
  {
    name: 'Xanh Thông Đậm (Pine Minimal)',
    primary: '#14532D',
    primaryHover: '#0F3E21',
    accent: '#16A34A',
    background: '#F2F8F4',
    cardBg: '#FFFFFF',
    textMain: '#0F2919',
    textMuted: '#4F6F5A',
    inputBg: '#F8FAF8',
    inputBorder: '#C6DCCE',
  },
  {
    name: 'Mịn Màng Tối Giản (Modern Olive/Jade)',
    primary: '#1B4332',
    primaryHover: '#112D21',
    accent: '#52B788',
    background: '#F5F7F6',
    cardBg: '#FFFFFF',
    textMain: '#1B2621',
    textMuted: '#586A61',
    inputBg: '#FAFBFB',
    inputBorder: '#D4DDD8',
  }
];

export const DEFAULT_TEMPLATE_CONFIG: EmailTemplateConfig = {
  badgeText: 'WORKSHOP DU HỌC 2026 • VÉ MIỄN PHÍ',
  organizerName: 'GLOBAL EDU NETWORK',
  organizerLogoText: '🎓 EDUGLOBAL',
  emailSubject: '[Mời Tham Gia] Workshop Du Học: Bí Quyết Săn Học Bổng 100% Mỹ, Úc, Canada',
  preheaderText: 'Đăng ký nhận vé miễn phí ngay hôm nay. Số lượng giới hạn 50 vé!',

  headline: 'WORKSHOP: BỨT PHÁ HỌC BỔNG DU HỌC 2026 - 2027',
  subheadline: 'Hành trình vươn ra thế giới & Chinh phục top 100 Đại học hàng đầu',
  description: 'Bạn đang tìm kiếm lộ trình du học tối ưu chi phí với các gói học bổng lên đến 100%? Hãy tham gia ngay buổi Workshop độc quyền được tư vấn trực tiếp bởi các cựu du học sinh và chuyên gia tư vấn giáo dục quốc tế.',

  eventDate: 'Chủ Nhật, 15 Tháng 08, 2026',
  eventTime: '09:00 - 12:00 (Sáng)',
  eventLocation: 'Khách sạn Grand Hotel, 123 Lê Lợi, Quận 1, TP.HCM',
  eventFormat: 'Trực tiếp (Offline) & Trực tuyến qua Zoom',

  speakers: [
    {
      id: '1',
      name: 'TS. Nguyễn Minh Anh',
      role: 'Cựu sinh viên Harvard • Chuyên gia Học bổng US',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    },
    {
      id: '2',
      name: 'MSc. Trần Quốc Tuấn',
      role: 'Giám đốc Tư vấn Giáo dục EduGlobal',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
    }
  ],

  benefits: [
    {
      id: '1',
      title: 'Chiến lược hồ sơ ấn tượng',
      description: 'Bí quyết viết bài luận cá nhân (SOP) thuyết phục Hội đồng tuyển sinh.',
    },
    {
      id: '2',
      title: 'Danh sách 100+ học bổng hot',
      description: 'Cập nhật danh sách học bổng Merit-based & Need-based mới nhất 2026.',
    },
    {
      id: '3',
      title: 'Sửa Hồ Sơ 1-1 Miễn Phí',
      description: 'Cơ hội được chuyên gia đánh giá trực tiếp hồ sơ học tập tại sự kiện.',
    }
  ],

  formTitle: 'ĐĂNG KÝ NHẬN VÉ MỜI MIỄN PHÍ',
  formSubtitle: 'Điền thông tin bên dưới để giữ chỗ và nhận mã vé QR tham dự',
  buttonText: 'ĐĂNG KÝ NHẬN VÉ NGAY',
  showEmailField: true,
  showCountrySelect: true,

  borderRadius: '16px',
  colorTheme: COLOR_PRESETS[0],
  titleFont: "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
  contentFont: "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
  defaultFont: "'Times New Roman', Times, Georgia, serif",
  formActionUrl: 'https://example.com/api/register-workshop',
};
