import { MessageCircle } from 'lucide-react';
import { companyInfo } from '@/data/siteData';

export default function FloatingWA() {
  return (
    <a
      href={companyInfo.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi PT Alberio Pratama Abadi melalui WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#1f9d55] hover:bg-[#198748] text-white font-semibold text-sm px-4 py-3 rounded-full shadow-lg transition-colors"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
