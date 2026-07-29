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
          
          {/* Google Apps Script Integration Section */}
          <div className="md:col-span-2 bg-slate-900 p-6 rounded-2xl border border-emerald-500/40 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <span className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg">📊</span>
                  <span>Google Apps Script - Tự Động Lưu Google Sheet &amp; Gửi Email</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Đoạn mã Apps Script dưới đây sẽ tự động lưu thông tin khách điền Form vào Google Sheet và lập tức gửi email thông báo tới <code className="text-emerald-300 font-mono">itsuki15021993@gmail.com</code>.
                </p>
              </div>

              <button
                onClick={() => {
                  const scriptText = `/**
 * GOOGLE APPS SCRIPT - TỰ ĐỘNG LƯU FORM VÀO GOOGLE SHEET & GỬI THÔNG BÁO EMAIL
 * Email nhận thông báo: itsuki15021993@gmail.com
 */

var NOTIFICATION_EMAIL = "itsuki15021993@gmail.com";

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Thời Gian",
        "Họ và Tên",
        "Số Điện Thoại",
        "Email",
        "Quốc Gia Du Học",
        "Ghi Chú"
      ]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#d1fae5");
    }
    
    var timestamp = new Date();
    var formattedTime = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss");
    
    var fullName = "";
    var phone = "";
    var email = "";
    var country = "";
    
    if (e && e.parameter) {
      fullName = e.parameter.fullName || e.parameter.name || "";
      phone = e.parameter.phone || e.parameter.tel || "";
      email = e.parameter.email || "";
      country = e.parameter.country || "";
    }
    
    sheet.appendRow([
      formattedTime,
      fullName,
      phone,
      email,
      country,
      "Đăng ký thành công"
    ]);
    
    sendEmailNotification(formattedTime, fullName, phone, email, country);
    
    return ContentService.createTextOutput(JSON.stringify({
      "result": "success",
      "message": "Đã lưu dữ liệu và gửi email thông báo thành công!"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      "result": "error",
      "error": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput("Web App Apps Script đang hoạt động bình thường!");
}

function sendEmailNotification(time, fullName, phone, email, country) {
  var subject = "🔔 [THÔNG BÁO FORM] Khách Hàng Mới Đăng Ký Workshop!";
  
  var htmlBody = '<div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">' +
    '<h2 style="color: #047857;">🎉 Có Khách Hàng Mới Đăng Ký!</h2>' +
    '<p>Hệ thống vừa ghi nhận lượt đăng ký lúc <strong>' + time + '</strong>:</p>' +
    '<table style="width: 100%; border-collapse: collapse; margin: 16px 0;">' +
      '<tr style="background-color: #f0fdf4;"><td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">Họ và tên:</td><td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #047857;">' + (fullName || 'Chưa điền') + '</td></tr>' +
      '<tr><td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">Số điện thoại:</td><td style="padding: 8px; border: 1px solid #cbd5e1;"><a href="tel:' + phone + '">' + (phone || 'Chưa điền') + '</a></td></tr>' +
      '<tr style="background-color: #f0fdf4;"><td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">Email:</td><td style="padding: 8px; border: 1px solid #cbd5e1;">' + (email || 'Chưa điền') + '</td></tr>' +
      '<tr><td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold;">Quốc gia quan tâm:</td><td style="padding: 8px; border: 1px solid #cbd5e1;">' + (country || 'Chưa chọn') + '</td></tr>' +
    '</table>' +
    '<p style="font-size: 12px; color: #64748b;">Email được gửi tự động tới ' + NOTIFICATION_EMAIL + '</p>' +
    '</div>';
  
  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    subject: subject,
    htmlBody: htmlBody
  });
}`;
                  navigator.clipboard.writeText(scriptText);
                  setCopiedPlatform('script');
                  setTimeout(() => setCopiedPlatform(null), 3000);
                }}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center space-x-2 transition-all"
              >
                {copiedPlatform === 'script' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Đã Sao Chép Script!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-white" />
                    <span>Sao Chép Google Apps Script</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono max-h-[220px] overflow-y-auto">
              <pre className="text-emerald-300 whitespace-pre-wrap">
{`/**
 * GOOGLE APPS SCRIPT - TỰ ĐỘNG LƯU FORM VÀO GOOGLE SHEET & GỬI THÔNG BÁO EMAIL
 * Email nhận thông báo: itsuki15021993@gmail.com
 */

var NOTIFICATION_EMAIL = "itsuki15021993@gmail.com";

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Thời Gian", "Họ và Tên", "Số Điện Thoại", "Email", "Quốc Gia Du Học", "Ghi Chú"]);
      sheet.getRange(1, 1, 1, 6).setFontWeight("bold").setBackground("#d1fae5");
    }
    
    var timestamp = new Date();
    var formattedTime = Utilities.formatDate(timestamp, Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss");
    
    var fullName = e.parameter.fullName || e.parameter.name || "";
    var phone = e.parameter.phone || e.parameter.tel || "";
    var email = e.parameter.email || "";
    var country = e.parameter.country || "";
    
    sheet.appendRow([formattedTime, fullName, phone, email, country, "Đăng ký thành công"]);
    
    sendEmailNotification(formattedTime, fullName, phone, email, country);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendEmailNotification(time, fullName, phone, email, country) {
  var subject = "🔔 [THÔNG BÁO FORM] Khách Hàng Mới Đăng Ký Workshop!";
  var htmlBody = '<div style="font-family: Arial, sans-serif; color: #1e293b; padding: 20px;">' +
    '<h2 style="color: #047857;">🎉 Có Khách Hàng Mới Đăng Ký!</h2>' +
    '<p>Lượt đăng ký lúc: <strong>' + time + '</strong></p>' +
    '<ul>' +
      '<li><b>Họ và tên:</b> ' + (fullName || 'Chưa điền') + '</li>' +
      '<li><b>Số điện thoại:</b> ' + (phone || 'Chưa điền') + '</li>' +
      '<li><b>Email:</b> ' + (email || 'Chưa điền') + '</li>' +
      '<li><b>Quốc gia:</b> ' + (country || 'Chưa chọn') + '</li>' +
    '</ul>' +
    '</div>';
  
  MailApp.sendEmail({ to: NOTIFICATION_EMAIL, subject: subject, htmlBody: htmlBody });
}`}
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs text-slate-300 pt-1">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="font-bold text-emerald-400 block mb-1">1. Tạo Trang Tính</span>
                <p className="text-[11px] text-slate-400">Mở Google Sheets mới, vào <strong>Tiện ích mở rộng (Extensions)</strong> &gt; <strong>Apps Script</strong>.</p>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="font-bold text-emerald-400 block mb-1">2. Dán Mã Script</span>
                <p className="text-[11px] text-slate-400">Xóa hết mã cũ trong <code>Code.gs</code>, dán đoạn mã trên vào và nhấn <strong>Ctrl+S</strong> để lưu.</p>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="font-bold text-emerald-400 block mb-1">3. Triển Khai Web App</span>
                <p className="text-[11px] text-slate-400">Nhấn <strong>Triển khai (Deploy)</strong> &gt; <strong>Triển khai mới</strong>. Chọn <strong>Ứng dụng web (Web App)</strong>.</p>
              </div>
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60">
                <span className="font-bold text-emerald-400 block mb-1">4. Cấp Quyền Truy Cập</span>
                <p className="text-[11px] text-slate-400">Đặt <em>"Ai có quyền truy cập"</em> thành <strong>Bất kỳ ai (Anyone)</strong>. Sao chép URL Web App thu được vào cấu hình Form.</p>
              </div>
            </div>
          </div>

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
