import React, { useState } from 'react';
import { CartItem, OrderDetails } from '../types';
import { X, Send, ChevronRight, CheckCircle2, ShoppingBag, MapPin, Phone, User, ExternalLink } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: (details: OrderDetails) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  // Form Fields State
  const [formData, setFormData] = useState<OrderDetails>({
    customerName: '',
    phone: '',
    deliveryAddress: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [successState, setSuccessState] = useState(false);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');
  const [linkedinLink, setLinkedinLink] = useState('');

  // Computations
  const itemsSubtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const shippingFee = itemsSubtotal > 100000 ? 0 : 3000;
  const grandTotal = itemsSubtotal + shippingFee;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.customerName.trim()) {
      errors.customerName = 'Nizina ryanyu rirakenewe / Full Name is required';
    }
    if (!formData.phone.trim()) {
      errors.phone = 'Terefone irakenewe / Phone is required';
    } else if (!/^[0-9+ ]{8,15}$/.test(formData.phone.trim())) {
      errors.phone = 'Numero ya terefone siyo / Incorrect phone number format';
    }
    if (!formData.deliveryAddress.trim()) {
      errors.deliveryAddress = 'Aho muba cyangwa mwabarizwa birakenewe / Address is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Craft highly customized message matching Rwandan social-checkout flow
    let orderParagraph = `Muraho M&G Fashion! Nitwa ${formData.customerName}. Ndashaka kugura iyi myenda / inkweto dukoresheje urubuga:\n\n`;
    
    cartItems.forEach((item, index) => {
      orderParagraph += `${index + 1}. ${item.product.name} (Gupima Size: ${item.selectedSize}) - Ubwinshi Qty: ${item.quantity} - Igiciro: ${(item.product.price * item.quantity).toLocaleString('en-US')} RWF\n`;
    });

    orderParagraph += `\n* Byose hamwe: ${grandTotal.toLocaleString('en-US')} RWF (Harimo no Kugeza: ${shippingFee === 0 ? 'Bubuntu' : `${shippingFee.toLocaleString('en-US')} RWF`})`;
    orderParagraph += `\n* Numero yanjye: ${formData.phone}`;
    orderParagraph += `\n* Aho kugezwa: ${formData.deliveryAddress}`;
    if (formData.notes?.trim()) {
      orderParagraph += `\n* Icyitonderwa: ${formData.notes}`;
    }

    setGeneratedMessage(orderParagraph);

    // Build WhatsApp order link (using standard international format for Rwanda)
    const finalWhatsappUrl = `https://wa.me/250781576317?text=${encodeURIComponent(orderParagraph)}`;
    setWhatsappLink(finalWhatsappUrl);

    // Dynamic LinkedIn address link construction as defined in mockup
    const linkedInBaseUrl = 'https://www.linkedin.com/in/nduwayezu-mireille-997634243?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app';
    const finalLinkedInUrl = `${linkedInBaseUrl}&text=${encodeURIComponent(orderParagraph)}`;
    setLinkedinLink(finalLinkedInUrl);

    // Save history
    onOrderSuccess(formData);
    setSuccessState(true);
  };

  const handleWhatsappAction = () => {
    window.open(whatsappLink, '_blank', 'referrerPolicy=no-referrer');
  };

  const handleLinkedinAction = () => {
    window.open(linkedinLink, '_blank', 'referrerPolicy=no-referrer');
  };

  return (
    <div
      id="checkout-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060e20]/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        id="checkout-modal-panel"
        className="glass-modal max-w-4xl w-full rounded-lg overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dynamic Success Check block */}
        {successState ? (
          <div className="w-full p-8 md:p-12 text-center flex flex-col items-center justify-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            
            <div className="space-y-2 max-w-lg">
              <span className="font-headline text-[10px] tracking-[0.3em] text-primary uppercase font-bold block">
                Uruhare Rwubahishijwe / Processed Successfully
              </span>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-on-surface">
                Murakoze Kora Order!
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Nizina lya <strong>{formData.customerName}</strong>, order yawe yanditse neza mu mateka y’ibagurwa muri system yacu!
                Kugirango urangize neza no gutunganya iyamamaza ryawe, kanda hasi uhite ohereza ubutumwa ku muhanzi kuri <strong>WhatsApp</strong> cyangwa <strong>LinkedIn</strong> nkuko bigaragazwa mu bucuruzi bwitwa Berwa na GM.
              </p>
            </div>

            {/* Generated Raw Message Details */}
            <div className="w-full max-w-lg bg-surface-container-lowest/80 border border-white/5 rounded-lg p-4 font-mono text-[11px] text-left text-on-surface-variant/90 space-y-1.5 whitespace-pre-wrap max-h-48 overflow-y-auto">
              {generatedMessage}
            </div>

            {/* Immediate Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl pt-2 justify-center">
              <button
                onClick={handleWhatsappAction}
                className="flex-grow flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-headline text-xs tracking-widest uppercase font-bold rounded cursor-pointer transition-all active:scale-95 shadow-md border border-emerald-500/30"
              >
                WhatsApp Kora Order
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                onClick={handleLinkedinAction}
                className="flex-grow flex items-center justify-center gap-2 px-6 py-3.5 bg-sky-700 hover:bg-sky-600 text-white font-headline text-xs tracking-widest uppercase font-bold rounded cursor-pointer transition-all active:scale-95 shadow-md border border-sky-600/30"
              >
                LinkedIn Kora Order
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                className="px-6 py-3.5 border border-white/10 hover:border-white/30 text-on-surface-variant hover:text-on-surface font-headline text-xs tracking-widest uppercase font-bold rounded cursor-pointer transition-all"
              >
                Funga / Close
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Column 1: Order Recap */}
            <div className="w-full md:w-5/12 p-6 md:p-8 bg-surface-container-lowest/50 border-r border-white/5 flex flex-col justify-between max-h-[600px] overflow-y-auto">
              <div>
                <h4 className="font-headline text-lg font-bold text-on-surface border-b border-white/10 pb-3 mb-4 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-primary" />
                  Kureba Order yawe
                </h4>

                {/* List items */}
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-2.5 items-center bg-white/[0.01] p-2 rounded">
                      <div className="w-10 h-12 rounded overflow-hidden flex-shrink-0 border border-white/10">
                        <img src={item.product.img} referrerPolicy="no-referrer" alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0 flex-grow">
                        <h5 className="font-headline text-xs font-bold text-on-surface truncate">{item.product.name}</h5>
                        <p className="font-headline text-[9px] text-on-surface-variant uppercase mt-0.5">
                          Size: {item.selectedSize} | Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-sans text-xs text-primary font-bold flex-shrink-0">
                        {(item.product.price * item.quantity).toLocaleString('en-US')} RWF
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Summary */}
              <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between font-headline text-[11px] text-on-surface-variant">
                  <span>Subtotal Amount</span>
                  <span className="font-sans">{itemsSubtotal.toLocaleString('en-US')} RWF</span>
                </div>
                <div className="flex justify-between font-headline text-[11px] text-on-surface-variant">
                  <span>Transport Delivery</span>
                  <span className="font-sans">
                    {shippingFee === 0 ? 'Bubuntu / Free' : `${shippingFee.toLocaleString('en-US')} RWF`}
                  </span>
                </div>
                <div className="flex justify-between font-headline text-xs font-bold text-on-surface pt-3 border-t border-white/5">
                  <span>Grand Total</span>
                  <span className="font-sans text-lg text-primary">{grandTotal.toLocaleString('en-US')} RWF</span>
                </div>
              </div>
            </div>

            {/* Column 2: Order Information Forms */}
            <form onSubmit={handleSubmit} className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-between relative max-h-[600px] overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-primary/40 text-on-surface hover:text-primary flex items-center justify-center transition-all cursor-pointer focus:outline-none"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-5">
                <div>
                  <h3 className="font-headline text-xl font-bold text-on-surface">Uzuza Amakuru</h3>
                  <p className="font-body text-xs text-on-surface-variant mt-1">
                    ngaho uzuzuza neza! Shyiramo amakuru y'aho tugomba kukujyereza umwenda wawe.
                  </p>
                </div>

                {/* Full name */}
                <div className="space-y-1.5 focus-within:text-primary transition-colors">
                  <label className="text-[10px] font-headline tracking-widest text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    Izina ryanyu ryose / Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="rugero: Agasaro nicole"
                    className="w-full bg-[#0b1326]/50 border-b border-white/10 focus:border-primary text-on-surface py-2 text-sm px-0.5 focus:outline-none transition-colors"
                  />
                  {formErrors.customerName && (
                    <span className="text-[10px] text-red-400 font-headline block mt-0.5">{formErrors.customerName}</span>
                  )}
                </div>

                {/* Phone number */}
                <div className="space-y-1.5 focus-within:text-primary transition-colors">
                  <label className="text-[10px] font-headline tracking-widest text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    Numero ya Terefone / Phone Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="rugero: 0788123456 cyangwa +25079..."
                    className="w-full bg-[#0b1326]/50 border-b border-white/10 focus:border-primary text-on-surface py-2 text-sm px-0.5 focus:outline-none transition-colors"
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] text-red-400 font-headline block mt-0.5">{formErrors.phone}</span>
                  )}
                </div>

                {/* Delivery address */}
                <div className="space-y-1.5 focus-within:text-primary transition-colors">
                  <label className="text-[10px] font-headline tracking-widest text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    Aho muba cyangwa mwatabariza / Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="deliveryAddress"
                    value={formData.deliveryAddress}
                    onChange={handleInputChange}
                    placeholder="rugero: Kigali, Nyarugenge, KN 4 Ave"
                    className="w-full bg-[#0b1326]/50 border-b border-white/10 focus:border-primary text-on-surface py-2 text-sm px-0.5 focus:outline-none transition-colors"
                  />
                  {formErrors.deliveryAddress && (
                    <span className="text-[10px] text-red-400 font-headline block mt-0.5">{formErrors.deliveryAddress}</span>
                  )}
                </div>

                {/* Optional Note */}
                <div className="space-y-1.5 focus-within:text-primary transition-colors">
                  <label className="text-[10px] font-headline tracking-widest text-on-surface-variant uppercase font-bold block">
                    Ibindi wifuza kutubwira / Custom Requests (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes || ''}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="rugero: Nifuza ko imyenda yandekera mugitondo."
                    className="w-full bg-[#0b1326]/50 border-b border-white/10 focus:border-primary text-on-surface py-2 text-xs px-0.5 focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Form buttons */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="hidden sm:block text-[10px] text-on-surface-variant max-w-xs leading-normal">
                  Kora click kuri button kugirango urangize order kandi uhite uyisanisha na LinkedIn!
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-primary-container hover:bg-primary text-on-primary-container font-headline text-xs tracking-widest uppercase font-bold rounded cursor-pointer transition-all active:scale-95 flex items-center justify-center gap-2 flex-shrink-0"
                >
                  Ohereza Kora Order
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
