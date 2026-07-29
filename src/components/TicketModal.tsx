import React from 'react';
import { CheckCircle2, QrCode, Calendar, MapPin, X, Download, Share2, Sparkles } from 'lucide-react';
import { EmailTemplateConfig, FormSubmissionData } from '../types';

interface TicketModalProps {
  submission: FormSubmissionData | null;
  config: EmailTemplateConfig;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ submission, config, onClose }) => {
  if (!submission) return null;

  const ticketCode = `EDU-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-emerald-100 relative">
        
        {/* Top Header */}
        <div className="bg-emerald-800 text-white p-6 relative text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-emerald-200 hover:text-white p-1 rounded-lg hover:bg-emerald-700/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 bg-emerald-700/80 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-500/30">
            <CheckCircle2 className="w-7 h-7 text-emerald-300" />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-950/60 text-emerald-300 border border-emerald-600/40 mb-2">
            XÁC NHẬN ĐĂNG KÝ THÀNH CÔNG
          </span>

          <h3 className="text-xl font-bold tracking-tight text-white">
            Vé Mời Workshop Du Học 2026
          </h3>
          <p className="text-xs text-emerald-200/90 mt-1">
            Mã QR vé đã được khởi tạo thành công!
          </p>
        </div>

        {/* Ticket Content */}
        <div className="p-6 space-y-5 bg-slate-50">
          
          {/* Main Ticket Card Design */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500" />

            {/* Ticket Code & QR */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">MÃ VÉ THAM DỰ</p>
                <p className="text-lg font-mono font-bold text-emerald-900">{ticketCode}</p>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200 flex flex-col items-center">
                <QrCode className="w-12 h-12 text-slate-800" />
                <span className="text-[10px] text-slate-500 font-mono mt-1">Scan at Check-in</span>
              </div>
            </div>

            {/* Registrant Info */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Họ và tên:</span>
                <span className="font-bold text-slate-800">{submission.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Số điện thoại:</span>
                <span className="font-bold text-slate-800">{submission.phone}</span>
              </div>
              {submission.email && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Email:</span>
                  <span className="font-bold text-slate-800">{submission.email}</span>
                </div>
              )}
              {submission.country && (
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Mục tiêu du học:</span>
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-xs border border-emerald-200/60">
                    {submission.country}
                  </span>
                </div>
              )}
            </div>

            {/* Workshop Logistics */}
            <div className="bg-emerald-50/70 p-3 rounded-lg border border-emerald-100/80 text-xs space-y-1.5 text-emerald-950">
              <div className="flex items-start space-x-2">
                <Calendar className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                <span><strong>Thời gian:</strong> {config.eventDate} ({config.eventTime})</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                <span><strong>Địa điểm:</strong> {config.eventLocation}</span>
              </div>
            </div>

          </div>

          <p className="text-xs text-center text-slate-500 italic">
            * Ban tổ chức đã gửi thông tin xác nhận vé qua SMS/Zalo đến số điện thoại <strong>{submission.phone}</strong>.
          </p>

          {/* Modal Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              onClick={() => alert(`Đã mô phỏng lưu vé ${ticketCode} về thiết bị!`)}
              className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-emerald-900/20"
            >
              <Download className="w-4 h-4" />
              <span>Lưu Vé Máy Tính</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-xl text-sm transition-colors"
            >
              Đóng
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
