import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, FileText, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { profileData } from '../data/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      setIsLoading(true);
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
            className="relative w-full max-w-4xl h-[88vh] rounded-2xl modern-card shadow-2xl z-10 overflow-hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={t('resume.title')}
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 border-b border-border-light dark:border-border-dark flex items-center justify-between gap-3 bg-canvas-light/60 dark:bg-canvas-dark/60 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="p-2 rounded-lg bg-accent-500/10 text-accent-600 dark:text-accent-400 shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-txt-light-primary dark:text-txt-dark-primary truncate">
                    {t('resume.title')}
                  </h3>
                  <p className="text-[11px] font-mono text-txt-light-secondary dark:text-txt-dark-secondary truncate">
                    {t('resume.fileName')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-txt-light-primary dark:text-txt-dark-primary text-xs font-medium hover:border-accent-500 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t('resume.openDocs')}</span>
                </a>
                <a
                  href={profileData.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-600 hover:bg-accent-700 text-white text-xs font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('resume.downloadPdf')}</span>
                </a>
                <button
                  onClick={onClose}
                  type="button"
                  className="p-1.5 rounded-lg border border-border-light dark:border-border-dark text-txt-light-secondary dark:text-txt-dark-secondary hover:text-txt-light-primary dark:hover:text-txt-dark-primary transition-colors"
                  aria-label={t('resume.close')}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded Document Preview */}
            <div className="relative flex-1 bg-zinc-100 dark:bg-zinc-900">
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-xs font-mono text-txt-light-secondary dark:text-txt-dark-secondary">
                  <Loader2 className="w-5 h-5 animate-spin text-accent-500" />
                  <span>{t('resume.loading')}</span>
                </div>
              )}
              <iframe
                src={profileData.resumePreviewUrl}
                title={t('resume.title')}
                onLoad={() => setIsLoading(false)}
                className="w-full h-full border-0 relative z-10"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
