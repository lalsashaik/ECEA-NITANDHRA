import {
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Twitter,
} from 'lucide-react';

interface SocialLinksStripProps {
  socialLinks?: Record<string, string> | null;
  email?: string;
}

export function SocialLinksStrip({ socialLinks, email }: SocialLinksStripProps) {
  const entries = socialLinks ? Object.entries(socialLinks).filter(([, url]) => Boolean(url)) : [];

  if (entries.length === 0 && !email) return null;

  const renderIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p === 'linkedin') return <Linkedin className="h-3.5 w-3.5" />;
    if (p === 'instagram') return <Instagram className="h-3.5 w-3.5" />;
    if (p === 'github') return <Github className="h-3.5 w-3.5" />;
    if (p === 'twitter') return <Twitter className="h-3.5 w-3.5" />;
    if (p === 'whatsapp') return <MessageCircle className="h-3.5 w-3.5" />;
    if (p === 'google-scholar') return <GraduationCap className="h-3.5 w-3.5" />;
    if (p === 'leetcode') {
      return <span className="text-[10px] font-extrabold leading-none">LC</span>;
    }
    return <Globe className="h-3.5 w-3.5" />;
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 pt-3">
      {entries.map(([platform, url]) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${platform}`}
          aria-label={`Open ${platform}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
        >
          {renderIcon(platform)}
        </a>
      ))}
      {email && (
        <a
          href={`mailto:${email}`}
          title={`Email ${email}`}
          aria-label={`Email ${email}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300"
        >
          <Mail className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}
