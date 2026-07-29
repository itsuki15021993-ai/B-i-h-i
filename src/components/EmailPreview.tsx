import React, { useState } from 'react';
import { Monitor, Smartphone, RefreshCw, Send, Lock, User, Phone, Mail as MailIcon, Globe, CheckCircle2 } from 'lucide-react';
import { EmailTemplateConfig, FormSubmissionData, PreviewDevice } from '../types';
import { generateEmailHTML } from '../utils/htmlGenerator';

interface EmailPreviewProps {
  config: EmailTemplateConfig;
  previewDevice: PreviewDevice;
  onSubmitTest: (data: FormSubmissionData) => void;
}

export const EmailPreview: React.FC<EmailPreviewProps> = ({
  config,
  previewDevice,
  onSubmitTest,
}) => {
  const [useIframeMode, setUseIframeMode] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormSubmissionData>({
    fullName: '',
    phone: '',
    email: '',
    country: 'USA',
  });

  const generatedHTML = generateEmailHTML(config);
  const { colorTheme, borderRadius } = config;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim()) {
      alert('Vui lòng nhập Họ và tên');
      return;
    }
    if (!formData.phone.trim()) {
      alert('Vui lòng nhập Số điện thoại');
      return;
    }
    onSubmitTest(formData);
  };

  return (
    <div className="flex-1 bg-slate-900/90 p-4 sm:p-6 overflow-y-auto flex flex-col items-center justify-start min-h-[calc(100vh-4rem)]">
      
      {/* Top Client Bar Simulation */}
      <div className="w-full max-w-4xl bg-slate-800 rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden mb-6">
        
        {/* Email Client Top Status Bar */}
        <div className="bg-slate-850 px-4 py-3 border-b border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            <span className="text-slate-400 ml-2 font-mono text-[11px] hidden sm:inline">Gmail Client Preview</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setUseIframeMode(!useIframeMode)}
              className={`px-3 py-1 rounded-lg font-medium text-xs border transition-all flex items-center space-x-1.5 ${
                useIframeMode
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                  : 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
              }`}
            >
              <RefreshCw className="w-3 h-3" />
              <span>{useIframeMode ? 'Chế độ iFrame Mã Gốc' : 'Chế độ Form Tương Tác'}</span>
            </button>

            <div className="text-slate-400 text-xs hidden md:block">
              Chiều rộng: <strong className="text-slate-200">{previewDevice === 'desktop' ? '600px' : '375px'}</strong>
            </div>
          </div>
        </div>

        {/* Inbox Email Metadata Header */}
        <div className="p-4 bg-slate-800/90 border-b border-slate-700/50 space-y-2">
          <div className="flex items-start justify-between">
            <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center space-x-2">
              <span className="text-emerald-400">✉️</span>
              <span className="truncate">{config.emailSubject}</span>
            </h2>
            <span className="text-xs text-slate-400 whitespace-nowrap bg-slate-700/50 px-2 py-1 rounded">Hôm nay, 09:00</span>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-slate-200">{config.organizerLogoText}</span>
              <span className="text-slate-400">&lt;event@eduglobal.edu.vn&gt;</span>
            </div>
            <span className="text-slate-400 text-[11px] hidden sm:inline">Tới: ban.hocvien@gmail.com</span>
          </div>
        </div>

        {/* EMAIL BODY CANVAS */}
        <div
          className="p-4 sm:p-8 flex justify-center transition-all duration-300 overflow-x-auto"
          style={{ backgroundColor: colorTheme.background }}
        >
          {useIframeMode ? (
            /* IFRAME RAW HTML MODE */
            <div
              className={`transition-all duration-300 ${
                previewDevice === 'desktop'
                  ? 'w-[600px] shadow-xl rounded-2xl overflow-hidden'
                  : 'w-[375px] shadow-xl rounded-2xl overflow-hidden border-8 border-slate-900 bg-slate-900'
              }`}
            >
              <iframe
                title="Email Preview"
                srcDoc={generatedHTML}
                className="w-full h-[800px] border-0 bg-white"
              />
            </div>
          ) : (
            /* INTERACTIVE REACT DOM RENDER MODE (ALLOWS DIRECT FORM TESTING) */
            <div
              className={`transition-all duration-300 bg-white text-slate-800 shadow-2xl border border-slate-200/80 overflow-hidden ${
                previewDevice === 'desktop'
                  ? 'w-full max-w-[600px]'
                  : 'w-[375px] border-8 border-slate-900 rounded-[32px]'
              }`}
              style={{
                borderRadius: previewDevice === 'desktop' ? borderRadius : '24px',
                fontFamily: config.defaultFont || "'Times New Roman', Times, Georgia, serif",
              }}
            >
              {/* BRAND HEADER */}
              <div
                className="px-6 py-5 text-white flex items-center justify-between"
                style={{
                  backgroundColor: colorTheme.primary,
                  borderBottom: `3px solid ${colorTheme.accent}`,
                  fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                }}
              >
                <span className="font-bold text-lg tracking-wide">{config.organizerLogoText}</span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
                  {config.organizerName}
                </span>
              </div>

              {/* HERO SECTION */}
              <div className="p-6 sm:p-8 text-center">
                <span
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 border"
                  style={{
                    backgroundColor: `${colorTheme.primary}12`,
                    color: colorTheme.primary,
                    borderColor: `${colorTheme.primary}30`,
                    fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                  }}
                >
                  {config.badgeText}
                </span>

                <h1
                  className="text-xl sm:text-2xl font-extrabold tracking-tight mb-3"
                  style={{
                    color: colorTheme.primary,
                    fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                  }}
                >
                  {config.headline}
                </h1>

                <p
                  className="text-sm font-semibold mb-4 text-slate-700"
                  style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                >
                  {config.subheadline}
                </p>

                <p
                  className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto mb-6"
                  style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                >
                  {config.description}
                </p>

                {/* LOGISTICS BOX */}
                <div
                  className="p-4 rounded-xl text-left text-xs sm:text-sm space-y-2 border-l-4 shadow-sm"
                  style={{
                    backgroundColor: colorTheme.background,
                    borderColor: colorTheme.primary,
                    fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
                  }}
                >
                  <div>
                    <span className="font-bold" style={{ color: colorTheme.primary, fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif" }}>📅 Thời gian:</span>{' '}
                    <span className="font-semibold text-slate-800">{config.eventDate} | {config.eventTime}</span>
                  </div>
                  <div>
                    <span className="font-bold" style={{ color: colorTheme.primary, fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif" }}>📍 Địa điểm:</span>{' '}
                    <span className="font-semibold text-slate-800">{config.eventLocation}</span>
                  </div>
                  <div>
                    <span className="font-bold" style={{ color: colorTheme.primary, fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif" }}>🌐 Hình thức:</span>{' '}
                    <span className="font-semibold text-slate-800">{config.eventFormat}</span>
                  </div>
                </div>
              </div>

              {/* BENEFITS LIST */}
              {config.benefits.length > 0 && (
                <div className="px-6 sm:px-8 pb-6">
                  <h2
                    className="text-xs font-bold uppercase tracking-wider mb-3 pb-2 border-b border-slate-200"
                    style={{
                      color: colorTheme.primary,
                      fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                    }}
                  >
                    ✨ Quyền Lợi Khi Tham Gia Workshop
                  </h2>
                  <div className="space-y-3">
                    {config.benefits.map((benefit) => (
                      <div key={benefit.id} className="flex items-start space-x-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                          style={{
                            backgroundColor: `${colorTheme.primary}18`,
                            color: colorTheme.primary,
                            fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                          }}
                        >
                          ✓
                        </div>
                        <div>
                          <strong
                            className="text-xs sm:text-sm text-slate-800 block"
                            style={{ fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif" }}
                          >
                            {benefit.title}
                          </strong>
                          <span
                            className="text-xs text-slate-500 leading-snug block"
                            style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                          >
                            {benefit.description}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SPEAKERS */}
              {config.speakers.length > 0 && (
                <div className="px-6 sm:px-8 pb-6">
                  <h2
                    className="text-xs font-bold uppercase tracking-wider mb-3 pb-2 border-b border-slate-200"
                    style={{
                      color: colorTheme.primary,
                      fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                    }}
                  >
                    👥 Diễn Giả Độc Quyền
                  </h2>
                  <div className={`grid gap-3 ${config.speakers.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                    {config.speakers.map((speaker) => (
                      <div
                        key={speaker.id}
                        className="p-3 rounded-xl text-center flex flex-col items-center"
                        style={{ backgroundColor: colorTheme.background }}
                      >
                        <img
                          src={speaker.avatarUrl}
                          alt={speaker.name}
                          className="w-14 h-14 rounded-full object-cover mb-2 border-2"
                          style={{ borderColor: colorTheme.primary }}
                        />
                        <strong
                          className="text-xs font-bold block"
                          style={{
                            color: colorTheme.primary,
                            fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                          }}
                        >
                          {speaker.name}
                        </strong>
                        <span
                          className="text-[11px] text-slate-500 leading-tight block mt-1"
                          style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                        >
                          {speaker.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* INTERACTIVE FORM CONTAINER (HIGHLIGHTED BOX) */}
              <div className="px-6 sm:px-8 pb-8">
                <div
                  className="p-6 rounded-2xl text-center border-2 shadow-sm"
                  style={{
                    backgroundColor: colorTheme.background,
                    borderColor: `${colorTheme.primary}30`,
                  }}
                >
                  <h3
                    className="text-base sm:text-lg font-extrabold uppercase mb-1"
                    style={{
                      color: colorTheme.primary,
                      fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                    }}
                  >
                    🎟️ {config.formTitle}
                  </h3>
                  <p
                    className="text-xs text-slate-500 mb-5"
                    style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                  >
                    {config.formSubtitle}
                  </p>

                  <form onSubmit={handleSubmit} className="text-left space-y-4">
                    
                    {/* FIELD 1: FULL NAME */}
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                      >
                        Họ và tên của bạn <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          placeholder="Ví dụ: Nguyễn Văn A"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-lg border outline-none transition-all focus:ring-2"
                          style={{
                            backgroundColor: colorTheme.inputBg,
                            borderColor: colorTheme.inputBorder,
                            color: colorTheme.textMain,
                            fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
                          }}
                        />
                      </div>
                    </div>

                    {/* FIELD 2: PHONE NUMBER */}
                    <div>
                      <label
                        className="block text-xs font-bold text-slate-700 mb-1"
                        style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                      >
                        Số điện thoại (Nhận vé qua Zalo/SMS) <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          placeholder="Ví dụ: 0912 345 678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-lg border outline-none transition-all focus:ring-2"
                          style={{
                            backgroundColor: colorTheme.inputBg,
                            borderColor: colorTheme.inputBorder,
                            color: colorTheme.textMain,
                            fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
                          }}
                        />
                      </div>
                    </div>

                    {/* FIELD 3: EMAIL (OPTIONAL) */}
                    {config.showEmailField && (
                      <div>
                        <label
                          className="block text-xs font-bold text-slate-700 mb-1"
                          style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                        >
                          Địa chỉ Email (Nhận tài liệu)
                        </label>
                        <div className="relative">
                          <MailIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="email"
                            placeholder="email@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-lg border outline-none transition-all"
                            style={{
                              backgroundColor: colorTheme.inputBg,
                              borderColor: colorTheme.inputBorder,
                              color: colorTheme.textMain,
                              fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {/* FIELD 4: COUNTRY */}
                    {config.showCountrySelect && (
                      <div>
                        <label
                          className="block text-xs font-bold text-slate-700 mb-1"
                          style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                        >
                          Quốc gia bạn muốn đi du học
                        </label>
                        <div className="relative">
                          <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <select
                            value={formData.country}
                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                            className="w-full pl-9 pr-3 py-2.5 text-xs sm:text-sm rounded-lg border outline-none transition-all"
                            style={{
                              backgroundColor: colorTheme.inputBg,
                              borderColor: colorTheme.inputBorder,
                              color: colorTheme.textMain,
                              fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif",
                            }}
                          >
                            <option value="USA">Mỹ (United States)</option>
                            <option value="Australia">Úc (Australia)</option>
                            <option value="Canada">Canada</option>
                            <option value="UK">Anh (United Kingdom)</option>
                            <option value="Singapore">Singapore / Châu Á</option>
                            <option value="Europe">Châu Âu (Đức, Thụy Sĩ...)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* SUBMIT BUTTON */}
                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 font-bold text-xs sm:text-sm rounded-lg text-white uppercase tracking-wider shadow-md transition-all active:scale-[0.98] mt-2 flex items-center justify-center space-x-2"
                      style={{
                        backgroundColor: colorTheme.primary,
                        fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif",
                      }}
                    >
                      <Send className="w-4 h-4" />
                      <span>{config.buttonText}</span>
                    </button>
                  </form>

                  <p
                    className="text-[11px] text-slate-400 mt-3 italic"
                    style={{ fontFamily: config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif" }}
                  >
                    💡 Bạn có thể thử điền Tên & Số điện thoại để thử nhận vé QR ngay trên bản xem trước này!
                  </p>

                </div>
              </div>

              {/* FOOTER */}
              <div
                className="p-6 text-center text-white text-xs"
                style={{
                  backgroundColor: colorTheme.primary,
                  fontFamily: config.defaultFont || "'Times New Roman', Times, Georgia, serif",
                }}
              >
                <p
                  className="font-bold tracking-wide mb-1"
                  style={{ fontFamily: config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif" }}
                >
                  {config.organizerName}
                </p>
                <p
                  className="text-[11px] opacity-80 mb-3"
                  style={{ fontFamily: config.defaultFont || "'Times New Roman', Times, Georgia, serif" }}
                >
                  123 Lê Lợi, Q.1, TP.HCM | Hotline: 1900 6789
                </p>
                <div
                  className="text-[10px] opacity-50 border-t border-white/20 pt-2"
                  style={{ fontFamily: config.defaultFont || "'Times New Roman', Times, Georgia, serif" }}
                >
                  © 2026 EduGlobal. All rights reserved. • <a href="#" className="underline">Unsubscribe</a>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};
