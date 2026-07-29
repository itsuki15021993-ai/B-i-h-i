import React from 'react';
import { BookOpen, CheckCircle2, ShieldCheck, Mail, Sparkles, FormInput, FileCode, Heart } from 'lucide-react';

export const UserGuide: React.FC = () => {
  return (
    <div className="flex-1 bg-slate-950 p-4 sm:p-8 overflow-y-auto min-h-[calc(100vh-4rem)] flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-6 text-slate-200">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-900/80 via-emerald-800/60 to-slate-900 p-6 sm:p-8 rounded-2xl border border-emerald-700/50 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-600/40">
              <Sparkles className="w-3.5 h-3.5 mr-1" /> HƯỚNG DẪN MẪU EMAIL WORKSHOP DU HỌC
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Đáp Ứng Hoàn Hảo Yêu Cầu Thiết Kế
            </h2>
            <p className="text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
              Mẫu Email Marketing được tối ưu hóa chuẩn HTML in CSS với tông màu xanh lá đậm, phong cách tối giản, đường nét bo góc và khối form lấy thông tin <strong>Tên + Số điện thoại</strong> của học viên.
            </p>
          </div>
        </div>

        {/* Requirements Checklist Card */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>Checklist Tính Năng Yêu Cầu</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            
            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                ✓
              </div>
              <div>
                <strong className="text-white text-sm block">Màu Chủ Đạo Xanh Lá Đậm</strong>
                <span className="text-slate-400">Sử dụng bảng màu Deep Forest Green (#0F4C3A, #064E3B, #14532D) tạo cảm giác uy tín, học thuật và chuyên nghiệp.</span>
              </div>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                ✓
              </div>
              <div>
                <strong className="text-white text-sm block">Thiết Kế Tối Giản (Minimalist)</strong>
                <span className="text-slate-400">Bố cục 1 cột sạch sẽ, căn khoảng cách nhịp nhàng, typography nổi bật, tránh rối mắt trên thiết bị di động.</span>
              </div>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                ✓
              </div>
              <div>
                <strong className="text-white text-sm block">Khung &amp; Ô Nhập Bo Góc</strong>
                <span className="text-slate-400">Ứng dụng border-radius (12px - 16px) cho thẻ container, các ô input và nút đăng ký giúp giao diện hiện đại mềm mại.</span>
              </div>
            </div>

            <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/50 flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                ✓
              </div>
              <div>
                <strong className="text-white text-sm block">Form Tên &amp; Số Điện Thoại</strong>
                <span className="text-slate-400">Đầy đủ ô nhập "Họ và tên" và "Số điện thoại (Zalo/SMS)" được thiết kế nổi bật kèm nút đăng ký kích thước lớn.</span>
              </div>
            </div>

          </div>
        </div>

        {/* Usage Tips */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Mẹo Tăng Tỷ Lệ Chuyển Đổi (CR) Cho Workshop Du Học</span>
          </h3>

          <ul className="space-y-2.5 text-xs text-slate-300 leading-relaxed list-disc pl-5">
            <li>
              <strong>Tiêu đề Email hấp dẫn:</strong> Sử dụng các từ khóa gây tò mò như <em>"[Vé Mời Mới] Workshop Du Học 2026: Bí Quyết Săn Học Bổng 100% Mỹ &amp; Úc"</em>.
            </li>
            <li>
              <strong>Thử nghiệm tương tác:</strong> Bạn có thể sử dụng thanh menu bên trái để đổi ngày giờ, tên diễn giả và thông tin địa điểm theo đúng Workshop của bạn.
            </li>
            <li>
              <strong>Mã vé QR tự động:</strong> Trong trình xem trực tiếp, bạn có thể thử nhập tên và số điện thoại bất kỳ để nghiệm thu trải nghiệm tạo vé QR tự động cho học viên.
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};
