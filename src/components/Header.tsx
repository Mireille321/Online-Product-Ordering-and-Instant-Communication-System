import { useState, useEffect } from 'react';
import { ShoppingBag, History, Menu } from 'lucide-react';

interface HeaderProps {
  onCartClick: () => void;
  onOrdersClick: () => void;
  cartCount: number;
}

export default function Header({ onCartClick, onOrdersClick, cartCount }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll height to apply beautiful glass backdrop effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-lg'
          : 'bg-transparent border-b border-white/5'
      }`}
    >
      <nav className="flex justify-between items-center w-full px-4 md:px-16 py-4">
        {/* Brand Label & Menu Toggle */}
        <div className="flex items-center gap-4">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary focus:outline-none hover:opacity-80 transition-opacity"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col">
            <h1
              id="brand-name"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-headline text-2xl md:text-3xl text-primary tracking-tighter cursor-pointer font-bold select-none hover:opacity-90 transition-opacity"
            >
              M&G fashion
            </h1>
            <span className="font-headline text-[9px] tracking-[0.25em] text-on-surface-variant uppercase -mt-1 block">
              Berwa na GM
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-headline text-xs tracking-widest uppercase">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-primary font-bold hover:text-primary transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('shop')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            Shop
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            About Story
          </button>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Order History */}
          <button
            id="order-history-btn"
            onClick={onOrdersClick}
            className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-white/10 text-on-surface-variant hover:text-primary transition-all cursor-pointer"
            title="Sura ibyo waguze / Order History"
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline font-headline text-[10px] tracking-wider uppercase font-medium">
              Orders
            </span>
          </button>

          {/* Cart Bag */}
          <button
            id="cart-bag-btn"
            onClick={onCartClick}
            className="relative flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-all cursor-pointer focus:outline-none"
            aria-label="View Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span
                id="cart-badge-count"
                className="absolute -top-1 -right-1 bg-primary-container text-on-primary-container text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse border border-background"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface-container border-b border-white/10 shadow-2xl py-6 px-6 space-y-4 animate-fade-in flex flex-col items-start font-headline text-sm tracking-widest uppercase">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="text-primary hover:text-primary py-2 text-left w-full border-b border-white/5"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('shop')}
            className="text-on-surface-variant hover:text-primary py-2 text-left w-full border-b border-white/5"
          >
            Shop Catalog
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-on-surface-variant hover:text-primary py-2 text-left w-full"
          >
            About Story
          </button>
        </div>
      )}
    </header>
  );
}
