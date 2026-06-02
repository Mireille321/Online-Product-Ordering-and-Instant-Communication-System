import { CartItem } from '../types';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldAlert, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, amount: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Calculators
  const itemsSubtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  // Flat-rate delivery is 3,000 RWF, or free if purchase is > 100,000 RWF
  const shippingThreshold = 100000;
  const shippingFee = itemsSubtotal > shippingThreshold || itemsSubtotal === 0 ? 0 : 3000;
  const grandTotal = itemsSubtotal + shippingFee;

  return (
    <div
      id="cart-overlay"
      className="fixed inset-0 z-50 flex justify-end bg-[#060e20]/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Sliding Drawer Block */}
      <div
        id="cart-drawer-container"
        className="glass-modal h-full w-full max-w-lg shadow-2xl flex flex-col justify-between border-l border-white/10 animate-slide-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Draw Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <span className="font-headline text-lg font-bold text-on-surface">
              Igiseke cyawe / Shopping Bag
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-xs text-on-surface-variant font-semibold">
              {cartItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primary/40 text-on-surface hover:text-primary flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            aria-label="Funga"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Goods List */}
        <div className="flex-grow p-6 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-[250px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-dashed border-white/20 flex items-center justify-center text-on-surface-variant/40">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-headline text-base font-bold text-on-surface">Basket is empty</h4>
                <p className="font-body text-xs text-on-surface-variant max-w-xs mt-1">
                  Urabona ko igiseke cy'imyambarire cyuzuyemo ubusa. Hitamo inkweto cyangwa imyenda ku rubuga!
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2 bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary font-headline text-[10px] tracking-widest uppercase font-bold rounded cursor-pointer"
              >
                Go Browse Shop
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-white/[0.02] border border-white/5 hover:border-white/10 p-3.5 rounded-lg transition-all"
              >
                {/* Media frame */}
                <div className="w-20 h-24 rounded-md overflow-hidden flex-shrink-0 border border-white/10">
                  <img
                    src={item.product.img}
                    referrerPolicy="no-referrer"
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details descriptors */}
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h5 className="font-headline text-sm font-bold text-on-surface line-clamp-1">
                      {item.product.name}
                    </h5>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-on-surface-variant hover:text-red-400 transition-colors p-1 cursor-pointer"
                      title="Gukuramo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-headline text-[10px] text-primary tracking-wider uppercase inline-block bg-white/5 border border-white/10 px-2 py-0.5 rounded mt-1">
                    Size: {item.selectedSize}
                  </p>

                  <div className="flex justify-between items-center mt-3">
                    {/* Item count toggle */}
                    <div className="flex items-center gap-2 bg-[#0b1326] border border-white/10 px-2 py-1 rounded">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                        aria-label="Kugabanya"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-headline text-xs text-on-surface font-bold min-w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                        aria-label="Kongera"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-sans text-xs text-[#ffd165] font-bold">
                      {(item.product.price * item.quantity).toLocaleString('en-US')} RWF
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary pricing calculations */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-surface-container-low/80 space-y-4">
            <div className="space-y-2 font-headline text-xs text-on-surface-variant">
              {/* Gross Subtotal */}
              <div className="flex justify-between">
                <span>Incamake y’ibiciro / Subtotal</span>
                <span className="font-sans text-on-surface">
                  {itemsSubtotal.toLocaleString('en-US')} RWF
                </span>
              </div>

              {/* Delivery rates */}
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5">
                  Kwihuta / Standard Delivery
                </span>
                <span className="font-sans text-on-surface">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
                      Bubuntu / Free
                    </span>
                  ) : (
                    `${shippingFee.toLocaleString('en-US')} RWF`
                  )}
                </span>
              </div>

              {/* Free delivery thresholds warning */}
              {itemsSubtotal < shippingThreshold && (
                <div className="bg-primary/5 border border-primary/15 rounded p-2.5 text-[10px] text-primary/95 flex items-center gap-1.5 mt-1 leading-normal">
                  <ShieldAlert className="w-4.5 h-4.5 text-primary flex-shrink-0" />
                  Kora order isumba 100,000 RWF ubone kugezwaho buntu (Free Delivery)!
                </div>
              )}
            </div>

            {/* Total */}
            <div className="flex justify-between items-baseline pt-2 border-t border-white/5 font-headline">
              <span className="text-sm font-bold text-on-surface">Byose hamwe / Total Amount</span>
              <span className="font-sans text-xl font-bold text-[#ffd165]">
                {grandTotal.toLocaleString('en-US')} RWF
              </span>
            </div>

            {/* Primary Order / Checkout Button */}
            <button
              onClick={onCheckout}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary-container hover:bg-primary text-on-primary-container font-headline text-xs tracking-widest uppercase font-bold rounded-md transition-all cursor-pointer shadow-lg active:scale-95"
            >
              Komeza Kora Order / Checkout now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
