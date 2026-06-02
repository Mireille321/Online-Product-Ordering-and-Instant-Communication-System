import { useState, useEffect } from 'react';
import { products } from './data';
import { Product, CartItem, OrderDetails, Category } from './types';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrdersHistoryModal from './components/OrdersHistoryModal';
import StorySection from './components/StorySection';
import Footer from './components/Footer';
import { Sparkles, ShieldCheck, Heart, ArrowRight, ArrowDown } from 'lucide-react';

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

export default function App() {
  // --- States ---
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [pastOrders, setPastOrders] = useState<SavedOrder[]>([]);
  
  const [selectedFilter, setSelectedFilter] = useState<Category>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Drawer / Modal visibility
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

  // --- Initialize state from LocalStorage ---
  useEffect(() => {
    const savedCart = localStorage.getItem('mg_fashion_cart_v1');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse saved cart:', e);
      }
    }

    const savedOrders = localStorage.getItem('mg_fashion_orders_v1');
    if (savedOrders) {
      try {
        setPastOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Failed to parse saved orders:', e);
      }
    }
  }, []);

  // --- Cart and Orders State Syncing ---
  const saveCartToLocalStorage = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('mg_fashion_cart_v1', JSON.stringify(items));
  };

  const saveOrdersToLocalStorage = (orders: SavedOrder[]) => {
    setPastOrders(orders);
    localStorage.setItem('mg_fashion_orders_v1', JSON.stringify(orders));
  };

  // --- Handlers ---
  const handleAddToCart = (product: Product, size: string) => {
    const cartItemId = `${product.id}-${size}`;
    const existing = cartItems.find((item) => item.id === cartItemId);

    if (existing) {
      const updated = cartItems.map((item) =>
        item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
      );
      saveCartToLocalStorage(updated);
    } else {
      const newItem: CartItem = {
        id: cartItemId,
        product,
        quantity: 1,
        selectedSize: size,
      };
      saveCartToLocalStorage([...cartItems, newItem]);
    }
    // Automatically open the cart drawer to provide sensory feedback
    setCartOpen(true);
  };

  // Direct checkout shortcut: select first available size and add to drawer
  const handleAddToCartDirect = (product: Product) => {
    const defaultSize = product.sizes[0];
    handleAddToCart(product, defaultSize);
  };

  const handleUpdateQuantity = (cartItemId: string, amount: number) => {
    const target = cartItems.find((item) => item.id === cartItemId);
    if (!target) return;

    const newQuantity = target.quantity + amount;
    if (newQuantity <= 0) {
      handleRemoveItem(cartItemId);
    } else {
      const updated = cartItems.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      );
      saveCartToLocalStorage(updated);
    }
  };

  const handleRemoveItem = (cartItemId: string) => {
    const updated = cartItems.filter((item) => item.id !== cartItemId);
    saveCartToLocalStorage(updated);
  };

  const handleOrderSuccess = (details: OrderDetails) => {
    // Generate order ID
    const randomId = `MG-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsSubtotal = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );
    const shippingFee = itemsSubtotal > 100000 ? 0 : 3000;
    const grandTotal = itemsSubtotal + shippingFee;

    // Create tracking message block
    let orderParagraph = `Muraho M&G Fashion! Nitwa ${details.customerName}. Ndashaka kugura iyi myenda / inkweto dukoresheje urubuga:\n\n`;
    cartItems.forEach((item, index) => {
      orderParagraph += `${index + 1}. ${item.product.name} (Size: ${item.selectedSize}) - Qty: ${item.quantity} - Price: ${(item.product.price * item.quantity).toLocaleString('en-US')} RWF\n`;
    });
    orderParagraph += `\n* Total Amount: ${grandTotal.toLocaleString('en-US')} RWF\n* Phone Contact: ${details.phone}\n* Location Address: ${details.deliveryAddress}`;

    const newSavedOrder: SavedOrder = {
      id: randomId,
      date: new Date().toISOString(),
      details,
      items: cartItems.map((item) => ({
        name: item.product.name,
        size: item.selectedSize,
        quantity: item.quantity,
        price: item.product.price,
      })),
      total: grandTotal,
      statusMessage: orderParagraph,
    };

    saveOrdersToLocalStorage([newSavedOrder, ...pastOrders]);
    // Wipe out current cart
    saveCartToLocalStorage([]);
  };

  // Helper smooth custom scroll navigation for catalogs
  const scrollToCatalog = () => {
    const element = document.getElementById('shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // --- Filtering computations ---
  const filteredProducts =
    selectedFilter === 'all'
      ? products
      : products.filter((p) => p.category === selectedFilter);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div id="app-shell" className="min-h-screen text-on-background bg-background selection:bg-primary/30 flex flex-col justify-between relative">
      
      {/* 1. Brand navigation sticky bar */}
      <Header
        onCartClick={() => setCartOpen(true)}
        onOrdersClick={() => setOrdersOpen(true)}
        cartCount={cartCount}
      />

      {/* Main Content Area */}
      <main className="flex-grow pt-20">
        
        {/* 2. Hero Section */}
        <section
          id="hero-section"
          className="relative h-[700px] min-h-[600px] flex items-center overflow-hidden px-4 md:px-16"
        >
          {/* Immersive Dark Layered Image Background */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_9ig2E9Opqpgetv9VfwgufNNAd7JttgfwYNUYqkMrsU55_is8dUBY9_nYm-MS8MPxBaqSHoEOtSAIKoUGx9AnbuC5zc-eR_qB99zlrDXNWLzFBXEL0PATG9bmeTMYyJHDMhrVlnPLvw2kJ4lizuDoGSuycQxUah4o_QuOkqw4kbRj4IFSkP5aIeCTEHUPElrv72JJzI3Jsg1_yFnrw5tvpEfMUD1zyjrm5RVUNR2cxQ-bs3eSpyscJF10JOx0OhMyhNkjPWByAHrQ"
              alt="Sophisticated Rwandan luxury fashion photography scene in Kigali"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover brightness-[0.25]"
            />
          </div>
          
          {/* Left Hero descriptors block */}
          <div className="relative z-10 max-w-4xl space-y-6">
            <p className="font-headline text-xs tracking-[0.3em] text-primary uppercase font-bold animate-pulse">
              Elegance Redefined
            </p>
            
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-on-surface leading-none tracking-tight">
              Berwa na GM <br />
              <span className="text-primary-container italic font-medium text-3xl md:text-5xl">
                (be style with M&G)
              </span>
            </h2>
            
            <p className="font-body text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
              Explore custom leather footwear, premium split lambskin suede jackets, and timeless silhouettes. Constructed with extreme geometric rigor and handcrafted in Kigali, Rwanda.
            </p>

            <div className="pt-6">
              <button
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary-container text-on-primary-container hover:bg-primary font-headline text-sm font-bold tracking-widest uppercase transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
              >
                Reba Ibicuruzwa / Shop Collections
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Right Floating Prestige card */}
          <div className="absolute bottom-10 right-16 hidden lg:block">
            <div className="glass-card p-6 flex items-center gap-4 rounded-lg">
              <div className="w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center text-primary bg-primary/5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="font-headline text-[10px] tracking-wider text-primary font-bold uppercase">
                  Premium Quality
                </p>
                <p className="font-headline text-sm text-on-surface font-semibold">
                  Rwandan Craftsmanship
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Products Catalog Grid Area */}
        <section id="shop" className="py-20 px-4 md:px-16 scroll-mt-10">
          <div className="flex flex-col items-center mb-16 space-y-6">
            <div className="text-center space-y-1">
              <h3 className="font-headline text-2xl md:text-4xl text-on-surface font-bold tracking-tight">
                Umuhanzi mu Myambarire / Catalog
              </h3>
              <p className="font-body text-xs md:text-sm text-on-surface-variant max-w-md leading-relaxed">
                Handpicked collections designed for exclusive comfort and premium styling
              </p>
            </div>

            {/* Design System Pills Category Filter */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-6 py-2 border font-headline text-[10px] tracking-widest uppercase font-bold rounded cursor-pointer transition-all ${
                  selectedFilter === 'all'
                    ? 'bg-primary-container text-on-primary-container border-primary-container border-opacity-100 shadow-md'
                    : 'border-white/10 hover:border-primary/40 bg-white/5 text-on-surface-variant'
                }`}
              >
                Zose / All
              </button>
              
              <button
                onClick={() => setSelectedFilter('sneakers')}
                className={`px-6 py-2 border font-headline text-[10px] tracking-widest uppercase font-bold rounded cursor-pointer transition-all ${
                  selectedFilter === 'sneakers'
                    ? 'bg-primary-container text-on-primary-container border-primary-container border-opacity-100 shadow-md'
                    : 'border-white/10 hover:border-primary/40 bg-white/5 text-on-surface-variant'
                }`}
              >
                Inkweto / Sneakers & Footwear
              </button>
              
              <button
                onClick={() => setSelectedFilter('clothes')}
                className={`px-6 py-2 border font-headline text-[10px] tracking-widest uppercase font-bold rounded cursor-pointer transition-all ${
                  selectedFilter === 'clothes'
                    ? 'bg-primary-container text-on-primary-container border-primary-container border-opacity-100 shadow-md'
                    : 'border-white/10 hover:border-primary/40 bg-white/5 text-on-surface-variant'
                }`}
              >
                Imyenda / Designer Clothes
              </button>
            </div>
          </div>

          {/* Active Product Grid */}
          <div
            id="product-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setSelectedProduct(p)}
                onAddToCartDirect={handleAddToCartDirect}
              />
            ))}
          </div>
        </section>

        {/* 4. Brand Legacy Narrative Story Section */}
        <StorySection />

      </main>

      {/* 5. Footer */}
      <Footer />

      {/* 6. Dynamic Glass Modals and Drawers */}
      
      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {/* Checkout Information and Booking Form */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Order history records tracker */}
      <OrdersHistoryModal
        isOpen={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        orders={pastOrders}
      />

    </div>
  );
}
