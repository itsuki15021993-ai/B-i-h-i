export interface Speaker {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
}

export interface ColorTheme {
  name: string;
  primary: string; // Dark Green primary (e.g., #0F4C3A, #064E3B, #14532D)
  primaryHover: string;
  accent: string;  // Light green / Sage accent (#22C55E, #86EFAC, #10B981)
  background: string; // Outer email background (#F4F7F5)
  cardBg: string; // Inner container (#FFFFFF)
  textMain: string; // Main dark text (#1E293B)
  textMuted: string; // Muted text (#64748B)
  inputBg: string; // Form input bg (#F8FAFC)
  inputBorder: string; // Input border color (#CBD5E1)
}

export interface EmailTemplateConfig {
  // Event Meta
  badgeText: string;
  organizerName: string;
  organizerLogoText: string;
  emailSubject: string;
  preheaderText: string;

  // Header & Main Title
  headline: string;
  subheadline: string;
  description: string;

  // Workshop Logistics
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventFormat: string; // 'Hybrid (Online & Offline)', 'Offline', 'Online'

  // Speakers & Benefits
  speakers: Speaker[];
  benefits: Benefit[];

  // Form Configuration
  formTitle: string;
  formSubtitle: string;
  buttonText: string;
  showEmailField: boolean;
  showCountrySelect: boolean;
  
  // Design Options
  borderRadius: '8px' | '12px' | '16px' | '24px';
  colorTheme: ColorTheme;
  titleFont: string;
  contentFont: string;
  defaultFont: string;
  
  // Custom Form Action URL (for Mailchimp / Google Forms / Custom API)
  formActionUrl: string;
}

export interface FormSubmissionData {
  fullName: string;
  phone: string;
  email?: string;
  country?: string;
}

export type PreviewDevice = 'desktop' | 'mobile';
export type ViewTab = 'preview' | 'code' | 'guide';
