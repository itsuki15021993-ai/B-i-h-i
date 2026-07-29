import React from 'react';
import { Mail, Code2, Download, Copy, Check, Sparkles, BookOpen, Smartphone, Monitor } from 'lucide-react';
import { ViewTab, PreviewDevice } from '../types';

interface NavbarProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  previewDevice: PreviewDevice;
  setPreviewDevice: (device: PreviewDevice) => void;
  onCopyHTML: () => void;
  onDownloadHTML: () => void;
  copied: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  previewDevice,
  setPreviewDevice,
  onCopyHTML,
  onDownloadHTML,
  copied,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & App Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/50">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-slate-100">
                Email Marketing Workshop Du Học
              </h1>
              <span className="hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-900/80 text-emerald-300 border border-emerald-700/50">
                <Sparkles className="w-3 h-3 mr-1 text-emerald-400" /> Standard Email HTML
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Thiết kế tối giản • Tông Xanh Lá Đậm • Bo Góc • Form Nhận Vé QR
            </p>
          </div>
        </div>

        {/* Middle Navigation Tabs & Devices */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          <div className="bg-slate-800/80 p-1 rounded-xl flex items-center border border-slate-700/60">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'preview'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">Xem Trực Tiếp</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'code'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Mã HTML</span>
            </button>

            <button
              onClick={() => setActiveTab('guide')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'guide'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden md:inline">Hướng Dẫn</span>
            </button>
          </div>

          {/* Device Frame Toggle (When in Preview) */}
          {activeTab === 'preview' && (
            <div className="hidden lg:flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 ml-2">
              <button
                onClick={() => setPreviewDevice('desktop')}
                title="Xem trên Máy tính (600px)"
                className={`p-1.5 rounded-lg transition-colors ${
                  previewDevice === 'desktop' ? 'bg-slate-700 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPreviewDevice('mobile')}
                title="Xem trên Điện thoại (375px)"
                className={`p-1.5 rounded-lg transition-colors ${
                  previewDevice === 'mobile' ? 'bg-slate-700 text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Action Export Buttons */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onCopyHTML}
            className="flex items-center space-x-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-xl text-xs sm:text-sm font-semibold border border-slate-700 transition-all active:scale-95 shadow-sm"
            title="Sao chép toàn bộ mã HTML Email"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Đã Sao Chép!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-300" />
                <span className="hidden sm:inline">Sao Chép HTML</span>
              </>
            )}
          </button>

          <button
            onClick={onDownloadHTML}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-emerald-950/40 transition-all active:scale-95"
            title="Tải file template.html"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Tải File .HTML</span>
          </button>
        </div>

      </div>
    </header>
  );
};
