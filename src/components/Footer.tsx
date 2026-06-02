import { Instagram, Linkedin, Heart, Globe, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-white/5 w-full py-12 md:py-20 px-4 md:px-16 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Core Narrative / Copyright block */}
        <div className="space-y-4 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-headline text-lg text-primary tracking-tighter font-bold">
              M&G fashion
            </h4>
            <span className="font-headline text-[9px] tracking-[0.2em] text-on-surface-variant uppercase mt-0.5">
              Berwa na GM - Rwanda
            </span>
          </div>
          <p className="font-body text-xs text-on-surface-variant max-w-sm leading-relaxed">
            © {new Date().getFullYear()} G&M Fashion. Crafted with prestige in Kigali, Rwanda. Elevating your everyday style with durable timeless pieces.
          </p>
        </div>

        {/* Brand Sitemap Columns */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs font-headline tracking-wider uppercase text-on-surface-variant">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Collections
          </button>
          <a
            href="#about"
            className="hover:text-primary transition-colors"
          >
            Our Story
          </a>
          <a
            href="#shop"
            className="hover:text-primary transition-colors"
          >
            Shop Catalog
          </a>
        </div>

        {/* Social Presence links */}
        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/nduwayezu-mireille-997634243?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/5 hover:text-primary text-on-surface-variant flex items-center justify-center transition-all hover:scale-110"
            title="Connect on LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-primary/5 hover:text-primary text-on-surface-variant flex items-center justify-center transition-all hover:scale-110"
            title="Follow on Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>

          {/* Return to Top toggle */}
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container hover:bg-primary flex items-center justify-center transition-all hover:scale-115 scroll-smooth cursor-pointer"
            title="Simbukira Hejuru / Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
