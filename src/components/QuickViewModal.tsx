import { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShieldCheck, ShoppingBag, Eye } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export default function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [successAnimation, setSuccessAnimation] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setSuccessAnimation(true);
    setTimeout(() => {
      setSuccessAnimation(false);
      onClose();
    }, 1000);
  };

  return (
    <div
      id="quick-view-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060e20]/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        id="quick-view-container"
        className="glass-modal max-w-4xl w-full rounded-lg overflow-hidden relative shadow-2xl flex flex-col md:flex-row border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Switch */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-surface-dim/80 backdrop-blur border border-white/10 text-on-surface hover:text-primary hover:border-primary/40 flex items-center justify-center transition-all cursor-pointer focus:outline-none"
          aria-label="Funga"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Column 1: Editorial Portrait Visual */}
        <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-auto md:h-[550px] relative overflow-hidden bg-surface-container-lowest">
          <img
            src={product.img}
            referrerPolicy="no-referrer"
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent hidden md:block" />
        </div>

        {/* Column 2: Garment Metrics & Story details */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between max-h-[550px] overflow-y-auto">
          <div>
            {/* Category Banner */}
            <span className="text-[10px] font-headline tracking-[0.25em] text-primary uppercase font-bold block mb-2">
              {product.category} COLLECTION
            </span>

            {/* Title / Name */}
            <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-surface leading-tight mb-2">
              {product.name}
            </h3>

            {/* Ratings & Aesthetics */}
            <div className="flex items-center gap-4 mb-4 border-b border-white/10 pb-4">
              <span className="font-sans text-xl font-bold text-primary">
                {product.price.toLocaleString('en-US')} RWF
              </span>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-0.5 rounded text-xs text-primary">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="font-bold">{product.rating}</span>
              </div>
            </div>

            {/* Description Narrative */}
            <div className="space-y-3 mb-6">
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                {product.description}
              </p>
              
              <div className="grid grid-cols-2 gap-3 pt-2 text-[11px] font-headline">
                <div className="bg-white/5 border border-white/10 p-2.5 rounded">
                  <span className="text-on-surface-variant block uppercase text-[9px] mb-1">Color Shade</span>
                  <span className="text-on-surface font-semibold">{product.color}</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-2.5 rounded">
                  <span className="text-on-surface-variant block uppercase text-[9px] mb-1">Material Blend</span>
                  <span className="text-on-surface font-semibold line-clamp-1" title={product.material}>
                    {product.material}
                  </span>
                </div>
              </div>
            </div>

            {/* Size Selector Chips */}
            <div className="mb-6">
              <label className="text-[10px] font-headline tracking-widest text-on-surface-variant uppercase font-bold block mb-2.5">
                Hitamo Umunini / Select Size
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border font-headline text-xs font-bold rounded transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'border-primary bg-primary-container text-on-primary-container'
                        : 'border-white/10 hover:border-white/35 bg-[#0b1326]/40 text-on-surface-variant'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Checkout/Add to Bag Button */}
          <div className="mt-4 pt-4 border-t border-white/10">
            <button
              onClick={handleAdd}
              disabled={successAnimation}
              className={`w-full flex items-center justify-center gap-3 py-3 font-headline text-xs tracking-widest uppercase font-bold rounded-md transition-all cursor-pointer ${
                successAnimation
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-primary-container hover:bg-primary text-on-primary-container border-primary-container'
              }`}
            >
              {successAnimation ? (
                <>Ibirimo Biratunganywa ...</>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Shyira mu Gipangu / Add to Bag
                </>
              )}
            </button>
            <div className="flex items-center gap-2 justify-center mt-3 text-[10px] text-on-surface-variant">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              Prestige quality guaranteed by expert tailors.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
