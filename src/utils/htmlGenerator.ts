import { EmailTemplateConfig } from '../types';

export function generateEmailHTML(config: EmailTemplateConfig): string {
  const { colorTheme, borderRadius } = config;

  const titleFont = config.titleFont || "'#9Slide03 SFU Futura_05 ExtraBold', 'Futura', 'Arial', sans-serif";
  const contentFont = config.contentFont || "'#9Slide03 SFU Napoli Light', 'Times New Roman', Times, serif";
  const defaultFont = config.defaultFont || "'Times New Roman', Times, Georgia, serif";

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="vi">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="x-apple-disable-message-reformatting" />
  <title>${escapeHtml(config.emailSubject)}</title>
  <style type="text/css">
    /* General Resets */
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: ${colorTheme.background}; font-family: ${defaultFont}; color: ${colorTheme.textMain}; }
    
    /* Font Helpers */
    .font-title { font-family: ${titleFont}; }
    .font-content { font-family: ${contentFont}; }
    .font-default { font-family: ${defaultFont}; }

    /* Responsive Queries */
    @media screen and (max-width: 600px) {
      .email-container { width: 100% !important; padding-left: 12px !important; padding-right: 12px !important; }
      .content-padding { padding: 20px 16px !important; }
      .headline-text { font-size: 22px !important; line-height: 28px !important; }
      .speaker-card { width: 100% !important; display: block !important; margin-bottom: 12px !important; }
      .form-input { font-size: 16px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: ${colorTheme.background}; font-family: ${defaultFont};">

  <!-- Preheader text for email preview -->
  <div style="display: none; font-size: 1px; color: #fefefe; line-height: 1px; font-family: ${defaultFont}; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden;">
    ${escapeHtml(config.preheaderText)}
  </div>

  <!-- Outer Background Table -->
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${colorTheme.background}; padding: 30px 0; font-family: ${defaultFont};">
    <tr>
      <td align="center">
        
        <!-- Main Email Container (Max 600px) -->
        <table border="0" cellpadding="0" cellspacing="0" width="600" class="email-container" style="width: 100%; max-width: 600px; background-color: ${colorTheme.cardBg}; border-radius: ${borderRadius}; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.05); border: 1px solid rgba(0,0,0,0.06);">
          
          <!-- BRAND HEADER BAR -->
          <tr>
            <td align="center" style="background-color: ${colorTheme.primary}; padding: 24px 30px; border-bottom: 3px solid ${colorTheme.accent};">
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td align="left" style="color: #ffffff; font-size: 18px; font-weight: 800; letter-spacing: 0.5px; font-family: ${titleFont};">
                    ${escapeHtml(config.organizerLogoText)}
                  </td>
                  <td align="right" style="color: ${colorTheme.accent}; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; font-family: ${titleFont};">
                    ${escapeHtml(config.organizerName)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- HERO BANNER SECTION -->
          <tr>
            <td align="center" class="content-padding" style="padding: 36px 36px 20px 36px; text-align: center;">
              
              <!-- Minimalist Badge -->
              <table border="0" cellpadding="0" cellspacing="0" align="center" style="margin-bottom: 20px;">
                <tr>
                  <td style="background-color: ${colorTheme.background}; color: ${colorTheme.primary}; font-size: 12px; font-weight: 800; padding: 6px 16px; border-radius: 50px; text-transform: uppercase; letter-spacing: 0.8px; border: 1px solid ${colorTheme.primary}20; font-family: ${titleFont};">
                    ${escapeHtml(config.badgeText)}
                  </td>
                </tr>
              </table>

              <!-- Main Headline -->
              <h1 class="headline-text" style="margin: 0 0 12px 0; color: ${colorTheme.primary}; font-size: 26px; font-weight: 800; line-height: 34px; letter-spacing: -0.3px; font-family: ${titleFont};">
                ${escapeHtml(config.headline)}
              </h1>

              <!-- Subheadline -->
              <p style="margin: 0 0 20px 0; color: ${colorTheme.textMain}; font-size: 16px; font-weight: 600; line-height: 24px; font-family: ${contentFont};">
                ${escapeHtml(config.subheadline)}
              </p>

              <!-- Description -->
              <p style="margin: 0 0 28px 0; color: ${colorTheme.textMuted}; font-size: 14px; line-height: 22px; max-width: 500px; margin-left: auto; margin-right: auto; font-family: ${contentFont};">
                ${escapeHtml(config.description)}
              </p>

              <!-- LOGISTICS BOX -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${colorTheme.background}; border-radius: 12px; padding: 20px; text-align: left; border-left: 4px solid ${colorTheme.primary}; font-family: ${contentFont};">
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="font-size: 14px; color: ${colorTheme.primary}; font-weight: 800; font-family: ${titleFont};">📅 Thời gian:</span>
                    <span style="font-size: 14px; color: ${colorTheme.textMain}; font-weight: 600; margin-left: 6px; font-family: ${contentFont};">${escapeHtml(config.eventDate)} | ${escapeHtml(config.eventTime)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom: 10px;">
                    <span style="font-size: 14px; color: ${colorTheme.primary}; font-weight: 800; font-family: ${titleFont};">📍 Địa điểm:</span>
                    <span style="font-size: 14px; color: ${colorTheme.textMain}; font-weight: 600; margin-left: 6px; font-family: ${contentFont};">${escapeHtml(config.eventLocation)}</span>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span style="font-size: 14px; color: ${colorTheme.primary}; font-weight: 800; font-family: ${titleFont};">🌐 Hình thức:</span>
                    <span style="font-size: 14px; color: ${colorTheme.textMain}; font-weight: 600; margin-left: 6px; font-family: ${contentFont};">${escapeHtml(config.eventFormat)}</span>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- BENEFITS SECTION -->
          ${config.benefits.length > 0 ? `
          <tr>
            <td class="content-padding" style="padding: 10px 36px 24px 36px;">
              <h2 style="margin: 0 0 16px 0; color: ${colorTheme.primary}; font-size: 17px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; text-align: left; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; font-family: ${titleFont};">
                ✨ Quyền Lợi Khi Tham Gia Workshop
              </h2>
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                ${config.benefits.map(benefit => `
                  <tr>
                    <td width="28" valign="top" style="padding-bottom: 12px; font-size: 16px;">
                      <div style="background-color: ${colorTheme.primary}15; color: ${colorTheme.primary}; width: 22px; height: 22px; border-radius: 50%; text-align: center; line-height: 22px; font-size: 12px; font-weight: bold; font-family: ${titleFont};">✓</div>
                    </td>
                    <td valign="top" style="padding-bottom: 12px; text-align: left;">
                      <strong style="font-size: 14px; color: ${colorTheme.textMain}; display: block; font-family: ${titleFont};">${escapeHtml(benefit.title)}</strong>
                      <span style="font-size: 13px; color: ${colorTheme.textMuted}; line-height: 18px; font-family: ${contentFont};">${escapeHtml(benefit.description)}</span>
                    </td>
                  </tr>
                `).join('')}
              </table>
            </td>
          </tr>
          ` : ''}

          <!-- SPEAKERS SECTION -->
          ${config.speakers.length > 0 ? `
          <tr>
            <td class="content-padding" style="padding: 10px 36px 28px 36px;">
              <h2 style="margin: 0 0 16px 0; color: ${colorTheme.primary}; font-size: 17px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; text-align: left; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; font-family: ${titleFont};">
                👥 Diễn Giả Độc Quyền
              </h2>
              <table border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  ${config.speakers.map(speaker => `
                    <td class="speaker-card" width="${100 / config.speakers.length}%" valign="top" style="padding: 8px;">
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${colorTheme.background}; border-radius: 10px; padding: 16px; text-align: center;">
                        <tr>
                          <td align="center">
                            <img src="${speaker.avatarUrl}" alt="${escapeHtml(speaker.name)}" width="64" height="64" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 2px solid ${colorTheme.primary}; display: block; margin-bottom: 10px;" />
                            <strong style="font-size: 14px; color: ${colorTheme.primary}; display: block; margin-bottom: 4px; font-family: ${titleFont};">${escapeHtml(speaker.name)}</strong>
                            <span style="font-size: 12px; color: ${colorTheme.textMuted}; line-height: 16px; display: block; font-family: ${contentFont};">${escapeHtml(speaker.role)}</span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  `).join('')}
                </tr>
              </table>
            </td>
          </tr>
          ` : ''}

          <!-- REGISTRATION FORM CONTAINER (MAIN HIGHLIGHT) -->
          <tr>
            <td class="content-padding" style="padding: 0 36px 36px 36px;">
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: ${colorTheme.background}; border-radius: 14px; padding: 28px 24px; text-align: center; border: 2px solid ${colorTheme.primary}20;">
                <tr>
                  <td>
                    <!-- Form Title -->
                    <h3 style="margin: 0 0 6px 0; color: ${colorTheme.primary}; font-size: 20px; font-weight: 800; text-transform: uppercase; font-family: ${titleFont};">
                      🎟️ ${escapeHtml(config.formTitle)}
                    </h3>
                    <p style="margin: 0 0 20px 0; color: ${colorTheme.textMuted}; font-size: 13px; font-family: ${contentFont};">
                      ${escapeHtml(config.formSubtitle)}
                    </p>

                    <!-- HTML Form Definition -->
                    <form action="${escapeHtml(config.formActionUrl)}" method="POST" style="margin: 0; padding: 0;">
                      
                      <!-- FIELD 1: Full Name (Họ và Tên) -->
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 14px; text-align: left;">
                        <tr>
                          <td style="padding-bottom: 6px; font-size: 13px; font-weight: 700; color: ${colorTheme.textMain}; font-family: ${contentFont};">
                            Họ và tên của bạn <span style="color: #E11D48;">*</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="text" name="fullName" required placeholder="Ví dụ: Nguyễn Văn A" class="form-input" style="width: 100%; box-sizing: border-box; padding: 12px 14px; font-size: 14px; border: 1.5px solid ${colorTheme.inputBorder}; border-radius: 8px; background-color: ${colorTheme.inputBg}; color: ${colorTheme.textMain}; outline: none; font-family: ${contentFont};" />
                          </td>
                        </tr>
                      </table>

                      <!-- FIELD 2: Phone Number (Số điện thoại) -->
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 14px; text-align: left;">
                        <tr>
                          <td style="padding-bottom: 6px; font-size: 13px; font-weight: 700; color: ${colorTheme.textMain}; font-family: ${contentFont};">
                            Số điện thoại (Nhận vé qua Zalo/SMS) <span style="color: #E11D48;">*</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="tel" name="phone" required placeholder="Ví dụ: 0912 345 678" class="form-input" style="width: 100%; box-sizing: border-box; padding: 12px 14px; font-size: 14px; border: 1.5px solid ${colorTheme.inputBorder}; border-radius: 8px; background-color: ${colorTheme.inputBg}; color: ${colorTheme.textMain}; outline: none; font-family: ${contentFont};" />
                          </td>
                        </tr>
                      </table>

                      ${config.showEmailField ? `
                      <!-- FIELD 3: Email (Optional/Recommended) -->
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 14px; text-align: left;">
                        <tr>
                          <td style="padding-bottom: 6px; font-size: 13px; font-weight: 700; color: ${colorTheme.textMain}; font-family: ${contentFont};">
                            Địa chỉ Email (Nhận thông tin vé & tài liệu)
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <input type="email" name="email" placeholder="email@example.com" class="form-input" style="width: 100%; box-sizing: border-box; padding: 12px 14px; font-size: 14px; border: 1.5px solid ${colorTheme.inputBorder}; border-radius: 8px; background-color: ${colorTheme.inputBg}; color: ${colorTheme.textMain}; outline: none; font-family: ${contentFont};" />
                          </td>
                        </tr>
                      </table>
                      ` : ''}

                      ${config.showCountrySelect ? `
                      <!-- FIELD 4: Country of Interest -->
                      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 20px; text-align: left;">
                        <tr>
                          <td style="padding-bottom: 6px; font-size: 13px; font-weight: 700; color: ${colorTheme.textMain}; font-family: ${contentFont};">
                            Quốc gia bạn muốn đi du học
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <select name="country" class="form-input" style="width: 100%; box-sizing: border-box; padding: 12px 14px; font-size: 14px; border: 1.5px solid ${colorTheme.inputBorder}; border-radius: 8px; background-color: ${colorTheme.inputBg}; color: ${colorTheme.textMain}; outline: none; font-family: ${contentFont};">
                              <option value="USA">Mỹ (United States)</option>
                              <option value="Australia">Úc (Australia)</option>
                              <option value="Canada">Canada</option>
                              <option value="UK">Anh (United Kingdom)</option>
                              <option value="Singapore">Singapore / Châu Á</option>
                              <option value="Europe">Châu Âu (Đức, Hà Lan, Thụy Sĩ...)</option>
                            </select>
                          </td>
                        </tr>
                      </table>
                      ` : ''}

                      <!-- SUBMIT BUTTON -->
                      <button type="submit" style="width: 100%; background-color: ${colorTheme.primary}; color: #ffffff; font-size: 15px; font-weight: 800; padding: 14px; border: none; border-radius: 8px; cursor: pointer; text-transform: uppercase; letter-spacing: 0.5px; transition: background-color 0.2s; font-family: ${titleFont};">
                        👉 ${escapeHtml(config.buttonText)}
                      </button>
                    </form>

                    <!-- FALLBACK ACTION LINK FOR APP CLIENTS BLOCKING INTERACTIVE FORMS -->
                    <div style="margin-top: 14px; font-size: 12px; color: ${colorTheme.textMuted}; font-family: ${contentFont};">
                      <em>(*) Nếu form không tương tác được trên ứng dụng email của bạn, <a href="${escapeHtml(config.formActionUrl)}" target="_blank" style="color: ${colorTheme.primary}; font-weight: bold; text-decoration: underline; font-family: ${contentFont};">bấm vào đây để mở Form đăng ký</a>.</em>
                    </div>

                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center" style="background-color: ${colorTheme.primary}; padding: 24px 30px; text-align: center; color: #ffffff; font-family: ${defaultFont};">
              <p style="margin: 0 0 8px 0; font-size: 13px; font-weight: 700; letter-spacing: 0.5px; font-family: ${titleFont};">
                ${escapeHtml(config.organizerName)}
              </p>
              <p style="margin: 0 0 14px 0; font-size: 12px; opacity: 0.8; line-height: 18px; font-family: ${defaultFont};">
                Địa chỉ: Tòa nhà EduCenter, 123 Lê Lợi, Quận 1, TP. Hồ Chí Minh<br />
                Hotline: 1900 6789 | Email: contact@eduglobal.edu.vn
              </p>
              <div style="font-size: 11px; opacity: 0.6; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.15); font-family: ${defaultFont};">
                Bạn nhận được email này vì đã đăng ký tư vấn du học. <a href="#" style="color: #ffffff; text-decoration: underline; font-family: ${defaultFont};">Hủy đăng ký (Unsubscribe)</a>
              </div>
            </td>
          </tr>

        </table>
        
      </td>
    </tr>
  </table>

</body>
</html>`;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
