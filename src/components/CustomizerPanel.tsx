import React, { useState } from 'react';
import { Palette, Type, FormInput, Users, Plus, Trash2, Check, Layout, Sparkles, Sliders } from 'lucide-react';
import { EmailTemplateConfig, ColorTheme, Speaker, Benefit } from '../types';
import { COLOR_PRESETS } from '../data/presets';

interface CustomizerPanelProps {
  config: EmailTemplateConfig;
  onChangeConfig: (newConfig: EmailTemplateConfig) => void;
}

export const CustomizerPanel: React.FC<CustomizerPanelProps> = ({
  config,
  onChangeConfig,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'content' | 'form' | 'style' | 'speakers'>('content');

  const updateConfig = (fields: Partial<EmailTemplateConfig>) => {
    onChangeConfig({ ...config, ...fields });
  };

  const handleSelectPreset = (preset: ColorTheme) => {
    updateConfig({ colorTheme: preset });
  };

  // Speaker handlers
  const handleAddSpeaker = () => {
    const newSpeaker: Speaker = {
      id: Date.now().toString(),
      name: 'Chuyên Gia Tư Vấn',
      role: 'Đại diện Tuyển sinh Trường Đại Học',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    };
    updateConfig({ speakers: [...config.speakers, newSpeaker] });
  };

  const handleUpdateSpeaker = (id: string, fields: Partial<Speaker>) => {
    const updated = config.speakers.map((s) => (s.id === id ? { ...s, ...fields } : s));
    updateConfig({ speakers: updated });
  };

  const handleRemoveSpeaker = (id: string) => {
    updateConfig({ speakers: config.speakers.filter((s) => s.id !== id) });
  };

  // Benefit handlers
  const handleAddBenefit = () => {
    const newBenefit: Benefit = {
      id: Date.now().toString(),
      title: 'Quyền Lợi Mới',
      description: 'Mô tả ngắn gọn về giá trị nhận được.',
    };
    updateConfig({ benefits: [...config.benefits, newBenefit] });
  };

  const handleUpdateBenefit = (id: string, fields: Partial<Benefit>) => {
    const updated = config.benefits.map((b) => (b.id === id ? { ...b, ...fields } : b));
    updateConfig({ benefits: updated });
  };

  const handleRemoveBenefit = (id: string) => {
    updateConfig({ benefits: config.benefits.filter((b) => b.id !== id) });
  };

  return (
    <aside className="w-full lg:w-96 bg-slate-900 border-r border-slate-800 text-slate-200 flex flex-col h-full overflow-y-auto">
      
      {/* Sidebar Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/50 sticky top-0 z-10 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <Sliders className="w-5 h-5 text-emerald-400" />
          <h2 className="font-bold text-base text-white">Tùy Chỉnh Email Template</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Chỉnh sửa nội dung, màu xanh lá chủ đạo &amp; ô điền Tên/SĐT
        </p>

        {/* Subtab navigation */}
        <div className="grid grid-cols-4 gap-1 mt-3 bg-slate-800/80 p-1 rounded-xl text-xs font-medium border border-slate-700/60">
          <button
            onClick={() => setActiveSubTab('content')}
            className={`py-1.5 px-2 rounded-lg transition-all ${
              activeSubTab === 'content' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Nội dung"
          >
            <Type className="w-3.5 h-3.5 mx-auto sm:inline sm:mr-1" />
            <span className="hidden sm:inline">Nội dung</span>
          </button>
          <button
            onClick={() => setActiveSubTab('form')}
            className={`py-1.5 px-2 rounded-lg transition-all ${
              activeSubTab === 'form' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Form Đăng Ký"
          >
            <FormInput className="w-3.5 h-3.5 mx-auto sm:inline sm:mr-1" />
            <span className="hidden sm:inline">Form</span>
          </button>
          <button
            onClick={() => setActiveSubTab('style')}
            className={`py-1.5 px-2 rounded-lg transition-all ${
              activeSubTab === 'style' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Màu Xanh & Bo Góc"
          >
            <Palette className="w-3.5 h-3.5 mx-auto sm:inline sm:mr-1" />
            <span className="hidden sm:inline">Giao diện</span>
          </button>
          <button
            onClick={() => setActiveSubTab('speakers')}
            className={`py-1.5 px-2 rounded-lg transition-all ${
              activeSubTab === 'speakers' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Diễn Giả & Quyền Lợi"
          >
            <Users className="w-3.5 h-3.5 mx-auto sm:inline sm:mr-1" />
            <span className="hidden sm:inline">Diễn giả</span>
          </button>
        </div>
      </div>

      {/* SUBTAB CONTENT */}
      <div className="p-4 space-y-6 flex-1">
        
        {/* TAB 1: CONTENT */}
        {activeSubTab === 'content' && (
          <div className="space-y-4">
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Tiêu đề Email (Subject Line)</label>
              <input
                type="text"
                value={config.emailSubject}
                onChange={(e) => updateConfig({ emailSubject: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Thẻ Nhãn Badge Top</label>
              <input
                type="text"
                value={config.badgeText}
                onChange={(e) => updateConfig({ badgeText: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Tiêu Đề Lớn (Headline)</label>
              <input
                type="text"
                value={config.headline}
                onChange={(e) => updateConfig({ headline: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Tiêu Đề Phụ (Subheadline)</label>
              <input
                type="text"
                value={config.subheadline}
                onChange={(e) => updateConfig({ subheadline: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Mô Tả Giới Thiệu Workshop</label>
              <textarea
                rows={3}
                value={config.description}
                onChange={(e) => updateConfig({ description: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none resize-none"
              />
            </div>

            <hr className="border-slate-800" />

            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">THỜI GIAN &amp; ĐỊA ĐIỂM</h3>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Ngày Tổ Chức</label>
              <input
                type="text"
                value={config.eventDate}
                onChange={(e) => updateConfig({ eventDate: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Giờ Khai Mạc</label>
              <input
                type="text"
                value={config.eventTime}
                onChange={(e) => updateConfig({ eventTime: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Địa Điểm / Địa Chỉ</label>
              <input
                type="text"
                value={config.eventLocation}
                onChange={(e) => updateConfig({ eventLocation: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Hình Thức Tổ Chức</label>
              <input
                type="text"
                value={config.eventFormat}
                onChange={(e) => updateConfig({ eventFormat: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

          </div>
        )}

        {/* TAB 2: FORM CONFIGURATION */}
        {activeSubTab === 'form' && (
          <div className="space-y-4">
            <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-800/60 text-xs text-emerald-200 space-y-1">
              <div className="font-bold flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Form Đăng Ký Chuẩn Yêu Cầu</span>
              </div>
              <p className="text-[11px] text-emerald-300/80">
                Đã tích hợp đầy đủ 2 trường bắt buộc: <strong>Họ và tên</strong> &amp; <strong>Số điện thoại</strong>. Bạn có thể bật/tắt trường Email hoặc Quốc gia bên dưới.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Tiêu Đề Khối Form</label>
              <input
                type="text"
                value={config.formTitle}
                onChange={(e) => updateConfig({ formTitle: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none font-bold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Mô Tả Hướng Dẫn Trong Form</label>
              <input
                type="text"
                value={config.formSubtitle}
                onChange={(e) => updateConfig({ formSubtitle: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Nội Dung Nút Đăng Ký</label>
              <input
                type="text"
                value={config.buttonText}
                onChange={(e) => updateConfig({ buttonText: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none uppercase font-bold"
              />
            </div>

            <hr className="border-slate-800" />

            <h3 className="text-xs font-bold text-slate-300 uppercase">CÁC Ô NHẬP DỮ LIỆU</h3>

            <div className="space-y-2">
              {/* Mandatory Name */}
              <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 text-xs">
                <span className="font-medium text-slate-200">1. Họ và tên (Bắt buộc)</span>
                <span className="text-[10px] bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded font-bold">Khóa</span>
              </div>

              {/* Mandatory Phone */}
              <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 text-xs">
                <span className="font-medium text-slate-200">2. Số điện thoại (Bắt buộc)</span>
                <span className="text-[10px] bg-emerald-900/80 text-emerald-300 px-2 py-0.5 rounded font-bold">Khóa</span>
              </div>

              {/* Optional Email */}
              <label className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 text-xs cursor-pointer hover:bg-slate-800">
                <span className="font-medium text-slate-200">3. Hiển thị ô Email</span>
                <input
                  type="checkbox"
                  checked={config.showEmailField}
                  onChange={(e) => updateConfig({ showEmailField: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                />
              </label>

              {/* Optional Country */}
              <label className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-lg border border-slate-700/60 text-xs cursor-pointer hover:bg-slate-800">
                <span className="font-medium text-slate-200">4. Ô chọn Quốc gia du học</span>
                <input
                  type="checkbox"
                  checked={config.showCountrySelect}
                  onChange={(e) => updateConfig({ showCountrySelect: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-900 border-slate-700"
                />
              </label>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">URL Nhận Dữ Liệu Form (Form Action URL)</label>
              <input
                type="text"
                value={config.formActionUrl}
                onChange={(e) => updateConfig({ formActionUrl: e.target.value })}
                placeholder="https://your-crm.com/api/register"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:ring-1 focus:ring-emerald-500 outline-none font-mono"
              />
              <p className="text-[10px] text-slate-400">
                Đường dẫn nhận request POST từ Form (Mailchimp / Google Sheets / Website API).
              </p>
            </div>

          </div>
        )}

        {/* TAB 3: STYLING & COLORS */}
        {activeSubTab === 'style' && (
          <div className="space-y-4">
            
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">BẢNG MÀU XANH LÁ ĐẬM PRESETS</h3>

            <div className="grid grid-cols-1 gap-2.5">
              {COLOR_PRESETS.map((preset) => {
                const isSelected = config.colorTheme.primary === preset.primary;
                return (
                  <button
                    key={preset.name}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-800 border-emerald-500 ring-1 ring-emerald-500 shadow-md'
                        : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className="w-7 h-7 rounded-lg border border-white/20 shadow-inner flex items-center justify-center shrink-0"
                        style={{ backgroundColor: preset.primary }}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{preset.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{preset.primary}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: preset.accent }} title="Accent color" />
                      <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: preset.background }} title="Background" />
                    </div>
                  </button>
                );
              })}
            </div>

            <hr className="border-slate-800" />

            <h3 className="text-xs font-bold text-slate-300 uppercase">TÙY CHỈNH MÀU HEX CỤ THỂ</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">Màu Xanh Lá Đậm Chính:</span>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={config.colorTheme.primary}
                    onChange={(e) =>
                      updateConfig({
                        colorTheme: { ...config.colorTheme, primary: e.target.value },
                      })
                    }
                    className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs font-mono text-slate-200">{config.colorTheme.primary}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-300 font-medium">Màu Điểm Nhấn (Accent):</span>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={config.colorTheme.accent}
                    onChange={(e) =>
                      updateConfig({
                        colorTheme: { ...config.colorTheme, accent: e.target.value },
                      })
                    }
                    className="w-7 h-7 rounded cursor-pointer bg-transparent border-0"
                  />
                  <span className="text-xs font-mono text-slate-200">{config.colorTheme.accent}</span>
                </div>
              </div>
            </div>

            <hr className="border-slate-800" />

            <h3 className="text-xs font-bold text-slate-300 uppercase">ĐỘ BO GÓC KHUNG EMAIL</h3>

            <div className="grid grid-cols-4 gap-2">
              {(['8px', '12px', '16px', '24px'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => updateConfig({ borderRadius: r })}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    config.borderRadius === r
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <hr className="border-slate-800" />

            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">CẤU HÌNH PHÔNG CHỮ (TYPOGRAPHY)</h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Phông chữ Tiêu Đề (Headings)</label>
                <input
                  type="text"
                  value={config.titleFont}
                  onChange={(e) => updateConfig({ titleFont: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 font-mono outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <p className="text-[10px] text-slate-400">Đã cấu hình: <code>#9Slide03 SFU Futura_05 ExtraBold</code></p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Phông chữ Nội Dung (Body / Content)</label>
                <input
                  type="text"
                  value={config.contentFont}
                  onChange={(e) => updateConfig({ contentFont: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 font-mono outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <p className="text-[10px] text-slate-400">Đã cấu hình: <code>#9Slide03 SFU Napoli Light</code></p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Phông chữ Còn Lại (Default Fallback)</label>
                <input
                  type="text"
                  value={config.defaultFont}
                  onChange={(e) => updateConfig({ defaultFont: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 font-mono outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <p className="text-[10px] text-slate-400">Đã cấu hình: <code>Times New Roman</code></p>
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: SPEAKERS & BENEFITS */}
        {activeSubTab === 'speakers' && (
          <div className="space-y-6">
            
            {/* BENEFITS EDIT SECTION */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">QUYỀN LỢI THAM GIA ({config.benefits.length})</h3>
                <button
                  onClick={handleAddBenefit}
                  className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300 font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm</span>
                </button>
              </div>

              <div className="space-y-2">
                {config.benefits.map((b) => (
                  <div key={b.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 space-y-2 relative">
                    <button
                      onClick={() => handleRemoveBenefit(b.id)}
                      className="absolute top-2 right-2 text-slate-500 hover:text-rose-400"
                      title="Xóa"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => handleUpdateBenefit(b.id, { title: e.target.value })}
                      placeholder="Tiêu đề quyền lợi"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-bold"
                    />
                    <input
                      type="text"
                      value={b.description}
                      onChange={(e) => handleUpdateBenefit(b.id, { description: e.target.value })}
                      placeholder="Mô tả chi tiết"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300"
                    />
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-slate-800" />

            {/* SPEAKERS EDIT SECTION */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">DIỄN GIẢ ({config.speakers.length})</h3>
                <button
                  onClick={handleAddSpeaker}
                  className="flex items-center space-x-1 text-xs text-emerald-400 hover:text-emerald-300 font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm</span>
                </button>
              </div>

              <div className="space-y-2">
                {config.speakers.map((s) => (
                  <div key={s.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 space-y-2 relative">
                    <button
                      onClick={() => handleRemoveSpeaker(s.id)}
                      className="absolute top-2 right-2 text-slate-500 hover:text-rose-400"
                      title="Xóa"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="text"
                      value={s.name}
                      onChange={(e) => handleUpdateSpeaker(s.id, { name: e.target.value })}
                      placeholder="Tên diễn giả"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white font-bold"
                    />
                    <input
                      type="text"
                      value={s.role}
                      onChange={(e) => handleUpdateSpeaker(s.id, { role: e.target.value })}
                      placeholder="Chức danh / Thành tựu"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-slate-300"
                    />
                    <input
                      type="text"
                      value={s.avatarUrl}
                      onChange={(e) => handleUpdateSpeaker(s.id, { avatarUrl: e.target.value })}
                      placeholder="URL Ảnh Đại Diện"
                      className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-400 font-mono"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

    </aside>
  );
};
