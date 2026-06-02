import { X, ShoppingBag, Calendar, MapPin, User, ChevronRight, MessageSquare, ExternalLink } from 'lucide-react';
import { OrderDetails, CartItem } from '../types';

interface SavedOrder {
  id: string;
  date: string;
  details: OrderDetails;
  items: {
    name: string;
    size: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  statusMessage: string;
}

interface OrdersHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: SavedOrder[];
}

export default function OrdersHistoryModal({
  isOpen,
  onClose,
  orders,
}: OrdersHistoryModalProps) {
  if (!isOpen) return null;

  const handleWhatsappResend = (order: SavedOrder) => {
    const finalUrl = `https://wa.me/250784243989?text=${encodeURIComponent(order.statusMessage)}`;
    window.open(finalUrl, '_blank', 'referrerPolicy=no-referrer');
  };

  const handleLinkedinResend = (order: SavedOrder) => {
    const linkedInBaseUrl = 'https://www.linkedin.com/in/nduwayezu-mireille-997634243?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app';
    const finalUrl = `${linkedInBaseUrl}&text=${encodeURIComponent(order.statusMessage)}`;
    window.open(finalUrl, '_blank', 'referrerPolicy=no-referrer');
  };

  return (
    <div
      id="orders-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060e20]/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        id="orders-container"
        className="glass-modal max-w-2xl w-full rounded-lg overflow-hidden flex flex-col shadow-2xl border border-white/10 max-h-[85dvh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-surface-container-low/50">
          <div>
            <h3 className="font-headline text-lg font-bold text-on-surface">ibyo watumije / Order History</h3>
            <p className="font-body text-[10px] text-on-surface-variant uppercase tracking-wider mt-0.5">
              Purchases made on this browser
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primary/40 text-on-surface hover:text-primary flex items-center justify-center transition-all cursor-pointer focus:outline-none"
            aria-label="Funga"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Orders list container */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {orders.length === 0 ? (
            <div className="h-[250px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-dashed border-white/20 flex items-center justify-center text-on-surface-variant/40">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-headline text-sm font-bold text-on-surface">No orders checked out yet</h4>
                <p className="font-body text-xs text-on-surface-variant max-w-xs mt-1">
                  Nta cyemezo cyo kugura kiraboneka kuri uyu muzigo. Gerageza uhitemo imyambaro cyangwa inkweto maze uzikore order!
                </p>
              </div>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white/[0.02] border border-white/5 rounded-lg p-5 space-y-4 hover:border-white/10 transition-all"
              >
                {/* Order Meta Info */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-white/5 pb-3 font-headline">
                  <div>
                    <span className="text-primary text-xs font-bold font-mono tracking-tight block">
                      ID: #{order.id}
                    </span>
                    <span className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-1 font-body">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(order.date).toLocaleString()}
                    </span>
                  </div>
                  <span className="px-3 py-1 bg-[#171f33] border border-[#2d3449] text-primary font-bold text-xs rounded uppercase tracking-wider self-start sm:self-auto">
                    Total: {order.total.toLocaleString('en-US')} RWF
                  </span>
                </div>

                {/* Items Recap */}
                <div className="space-y-2">
                  <p className="font-headline text-[10px] tracking-widest text-on-surface-variant uppercase font-bold">
                    Ordered Clothes & Sneakers
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-body">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-[#0b1326]/40 p-2 border border-white/5 rounded">
                        <span className="truncate text-on-surface font-medium max-w-[70%]" title={item.name}>
                          {item.name}
                        </span>
                        <span className="text-on-surface-variant font-semibold text-[11px] flex-shrink-0">
                          Size {item.size} x{item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Logistics details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-headline bg-[#060e20]/20 p-3 rounded">
                  <div className="flex items-start gap-1.5 text-on-surface-variant">
                    <User className="w-4 h-4 text-primary shrink-0" />
                    <div>
                      <span className="text-[9px] text-on-surface-variant uppercase block">Recipient</span>
                      <strong className="text-on-surface font-medium">{order.details.customerName}</strong>
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5 text-on-surface-variant">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <div>
                      <span className="text-[9px] text-on-surface-variant uppercase block">Deliver to</span>
                      <strong className="text-on-surface font-medium line-clamp-1" title={order.details.deliveryAddress}>
                        {order.details.deliveryAddress}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Resubmit message shortcut */}
                <div className="flex flex-wrap gap-2.5 justify-end pt-1">
                  <button
                    onClick={() => handleWhatsappResend(order)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600/15 hover:bg-emerald-600/30 border border-emerald-500/20 hover:border-emerald-500/50 text-emerald-400 font-headline text-[10px] tracking-wider uppercase font-bold rounded cursor-pointer transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    WhatsApp Order
                    <ExternalLink className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleLinkedinResend(order)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-600/15 hover:bg-sky-600/30 border border-sky-500/20 hover:border-sky-500/50 text-sky-400 font-headline text-[10px] tracking-wider uppercase font-bold rounded cursor-pointer transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    LinkedIn Order
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
