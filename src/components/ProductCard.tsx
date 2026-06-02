import React from 'react';
import { Product } from '../types';
import { Sparkles, Eye, Plus } from 'lucide-react';

interface ProductCardProps {
  key?: any;
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCartDirect: (product: Product) => void;
}

export default function ProductCard({
  product,
  onQuickView,
  onAddToCartDirect,
}: ProductCardProps) {
  // Utility for formatting price as RWF currency (e.g. 45000 -> 45,000 RWF)
  const formatPrice = (price: number) => {
    return price.toLocaleString('en-US');
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="product-item glass-card glass-card-hover group flex flex-col h-full rounded-lg overflow-hidden relative"
    >
      {/* Product Image Area */}
      <div className="relative overflow-hidden aspect-[3/4] cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.img}
          referrerPolicy="no-referrer"
          alt={product.description}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Translucent Brand Category Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="px-3 py-1 bg-surface-dim/80 backdrop-blur-md rounded border border-white/10 text-primary font-headline text-[9px] tracking-[0.2em] uppercase font-bold">
            {product.category}
          </span>
        </div>

        {/* Soft Gold Trim Indicator for Perfect Premium Marks */}
        {product.rating >= 4.9 && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-0.5 bg-primary-container/90 text-on-primary-container font-headline text-[9px] font-bold rounded tracking-wider uppercase">
            <Sparkles className="w-2.5 h-2.5" />
            Top Piece
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex items-center gap-2 bg-surface-bright/80 hover:bg-surface border border-white/10 hover:border-primary px-4 py-2 font-headline text-[10px] tracking-wider uppercase text-on-surface transition-all rounded"
          >
            <Eye className="w-3.5 h-3.5" />
            Vula Ibisobanuro
          </button>
        </div>
      </div>

      {/* Product Information Area */}
      <div className="p-5 flex flex-col flex-grow justify-between bg-surface-container-low/50">
        <div>
          {/* Material & Color */}
          <p className="font-headline text-[10px] tracking-wider text-on-surface-variant uppercase mb-1">
            {product.material.split('&')[0]}
          </p>

          {/* Product Name */}
          <h4
            onClick={() => onQuickView(product)}
            className="font-headline text-lg hover:text-primary transition-colors cursor-pointer text-on-surface font-semibold line-clamp-1 mb-2"
          >
            {product.name}
          </h4>

          {/* Product Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-sans text-primary-fixed-dim font-bold text-lg">
              {formatPrice(product.price)} RWF
            </span>
          </div>
        </div>

        {/* Primary Interactive Direct Ordering/Add-to-bag */}
        <div className="space-y-2">
          <button
            onClick={() => onAddToCartDirect(product)}
            className="w-full flex items-center justify-center gap-2 py-2.5 border border-primary text-primary hover:bg-primary-container hover:text-on-primary-container hover:border-primary-container transition-all text-[11px] font-headline tracking-widest uppercase font-bold rounded-md group/btn cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Gura Kora Order
          </button>
        </div>
      </div>
    </div>
  );
}
