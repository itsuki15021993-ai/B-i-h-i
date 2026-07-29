import React, { useState } from 'react';
import { Copy, Check, Download, ExternalLink, HelpCircle, Sparkles, CheckCircle } from 'lucide-react';
import { EmailTemplateConfig } from '../types';
import { generateEmailHTML } from '../utils/htmlGenerator';

interface CodeExporterProps {
  config: EmailTemplateConfig;
  onCopyHTML: () => void;
  onDownloadHTML: () => void;
  copied: boolean;
}

export const CodeExporter: React.FC<CodeExporterProps> = ({
  config,
  onCopyHTML,
  onDownloadHTML,
  copied,
}) => {
  const [copiedPlatform, setCopiedPlatform] = useState<string | null>(null);
  const generatedHTML = generateEmailHTML(config);

  return (
    <div className="flex-1 bg-slate-950 p-4 sm:p-8 overflow-y-auto min-h-[calc(100vh-4rem)] flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-6">
        
        {/* Header Title Bar */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-xl">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <span className="text-emerald-400">&lt;/&gt;</span>
              <span>Mã Nguồn Email Marketing HTML &amp; Inline CSS</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Mã HTML chuẩn hóa table-layout 100% tương thích với Gmail, Outlook, Apple Mail, Yahoo Mail &amp; tất cả ứng dụng email.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onCopyHTML}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs sm:text-sm font-bold border border-slate-700 flex items-center space-x-2 transition-all active:scale-95"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Đã Sao Chép!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-300" />
                  <span>Sao Chép Toàn Bộ Mã</span>
                </>
              )}
            </button>

            <button
              onClick={onDownloadHTML}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-emerald-950/50 flex items-center space-x-2 transition-all active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Tải File .HTML</span>
            </button>
          </div>
        </div>

        {/* CODE VIEWER BOX */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
          <div className="bg-slate-850 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              <span className="text-slate-300 ml-2">workshop_du_hoc_template.html</span>
            </div>
            <span>Dung lượng: ~{(generatedHTML.length / 1024).toFixed(1)} KB</span>
          </div>

          <div className="p-4 bg-slate-950 overflow-x-auto max-h-[500px]">
            <pre className="text-xs font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap select-all">
              {generatedHTML}
            </pre>
          </div>
        </div>

        {/* INTEGRATION GUIDE & PLATFORMS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          {/* How to use in Mailchimp / Brevo / SendGrid */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Hướng Dẫn Nhúng Vào Nền Tảng Email</span>
            </h3>

            <ol className="space-y-3 text-xs text-slate-300 list-decimal pl-4 leading-relaxed">
              <li>
                <strong>Sao chép mã HTML</strong> bằng cách nhấn nút <em>"Sao Chép Toàn Bộ Mã"</em> ở trên.
              </li>
              <li>
                Truy cập trình soạn thảo chiến dịch trên <strong>Mailchimp / Brevo (Sendinblue) / SendGrid / GetResponse</strong>.
              </li>
              <li>
                Chọn loại block <strong>"Paste Code"</strong> hoặc <strong>"Code HTML Custom"</strong>.
              </li>
              <li>
                Dán toàn bộ mã vào. Form sẽ hiển thị chuẩn xác với màu xanh lá đậm &amp; giao diện bo góc!
              </li>
            </ol>
          </div>

          {/* Quick Platform Paste Tips */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              <span>Gửi Trực Tiếp Bằng Gmail / Outlook</span>
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed">
              Bạn cũng có thể dán trực tiếp mẫu HTML này vào Gmail bằng cách mở file <code>.html</code> trên trình duyệt web, ấn <strong>Ctrl+A</strong> (Chọn tất cả) và <strong>Ctrl+C</strong> (Sao chép), sau đó dán vào khung soạn thư Gmail!
            </p>

            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 text-xs text-slate-300 space-y-1">
              <span className="font-bold text-emerald-400 block">✔️ Đảm bảo tương thích:</span>
              <p className="text-[11px] text-slate-400">
                Tất cả CSS đã được inline trực tiếp trong thuộc tính <code>style="..."</code> của từng thẻ HTML table, đảm bảo không bị chặn bởi Outlook hay các client kiểm soát CSS nghiêm ngặt.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
