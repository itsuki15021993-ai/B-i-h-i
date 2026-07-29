import React, { useState } from 'react';
import { EmailTemplateConfig, ViewTab, PreviewDevice, FormSubmissionData } from './types';
import { DEFAULT_TEMPLATE_CONFIG } from './data/presets';
import { generateEmailHTML } from './utils/htmlGenerator';
import { Navbar } from './components/Navbar';
import { CustomizerPanel } from './components/CustomizerPanel';
import { EmailPreview } from './components/EmailPreview';
import { CodeExporter } from './components/CodeExporter';
import { UserGuide } from './components/UserGuide';
import { TicketModal } from './components/TicketModal';

export default function App() {
  const [config, setConfig] = useState<EmailTemplateConfig>(DEFAULT_TEMPLATE_CONFIG);
  const [activeTab, setActiveTab] = useState<ViewTab>('preview');
  const [previewDevice, setPreviewDevice] = useState<PreviewDevice>('desktop');
  const [submission, setSubmission] = useState<FormSubmissionData | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  // Copy HTML Handler
  const handleCopyHTML = () => {
    const html = generateEmailHTML(config);
    navigator.clipboard.writeText(html).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // Download .html Handler
  const handleDownloadHTML = () => {
    const html = generateEmailHTML(config);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `email_workshop_du_hoc_${Date.now()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Handle Form Submission Test inside Preview
  const handleSubmitTest = (data: FormSubmissionData) => {
    setSubmission(data);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        previewDevice={previewDevice}
        setPreviewDevice={setPreviewDevice}
        onCopyHTML={handleCopyHTML}
        onDownloadHTML={handleDownloadHTML}
        copied={copied}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Customizer Panel (Visible when editing/previewing) */}
        {activeTab === 'preview' && (
          <CustomizerPanel config={config} onChangeConfig={setConfig} />
        )}

        {/* Right Tab Content View */}
        {activeTab === 'preview' && (
          <EmailPreview
            config={config}
            previewDevice={previewDevice}
            onSubmitTest={handleSubmitTest}
          />
        )}

        {activeTab === 'code' && (
          <CodeExporter
            config={config}
            onCopyHTML={handleCopyHTML}
            onDownloadHTML={handleDownloadHTML}
            copied={copied}
          />
        )}

        {activeTab === 'guide' && <UserGuide />}

      </div>

      {/* Interactive Ticket Simulation Modal */}
      <TicketModal
        submission={submission}
        config={config}
        onClose={() => setSubmission(null)}
      />

    </div>
  );
}
