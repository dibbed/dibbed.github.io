import { motion } from "framer-motion";
import { Github, Send, Mail, Globe, MapPin, Youtube, Instagram, Linkedin, ExternalLink } from "lucide-react";
import { profile } from "@/data/resume-data";
import identity from "@/data/identity.json";
import { useLanguage } from "@/i18n/use-language";
import { useLightweightMode } from "@/hooks/use-lightweight-mode-context";
import { translations } from "@/i18n/translations";

const icons = { GitHub: Github, Telegram: Send, YouTube: Youtube, Instagram, LinkedIn: Linkedin };
const links = [
  ...identity.links.map(link => ({ icon: icons[link.label as keyof typeof icons] ?? ExternalLink, label: link.label, href: link.url })),
  { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
];

export function Contact() {
  const { t, lang } = useLanguage();
  const { isLightweight } = useLightweightMode();

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-border/40 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-4xl text-center">
        <motion.h2
          initial={isLightweight ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-6 text-3xl font-bold"
        >
          {t(translations.sections.getInTouch)}
        </motion.h2>

        <motion.div
          initial={isLightweight ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-wrap items-center justify-center gap-6"
          dir="ltr"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <l.icon className="h-4 w-4" aria-hidden="true" />
              {l.label}
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={isLightweight ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-2 text-base text-muted-foreground"
        >
          <div className="flex items-center justify-center gap-2">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === "fa" && profile.locationFa ? profile.locationFa : profile.location}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(translations.contact.languages)}</span>
          </div>
          <div className="mt-4 inline-block rounded-full border border-primary/35 bg-primary/10 px-4 py-1 font-mono text-xs font-medium text-primary">
            {t(translations.contact.available)}
          </div>
        </motion.div>

        <p className="mt-6 font-semibold">Evolve or Repeat.</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          {t({
            en: translations.contact.copyright.en(new Date().getFullYear()),
            fa: translations.contact.copyright.fa(new Date().getFullYear()),
          })}
        </p>
      </div>
    </footer>
  );
}
