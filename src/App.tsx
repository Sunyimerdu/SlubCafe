import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  Instagram, 
  MapPin, 
  ArrowRight, 
  ChevronRight,
  User,
  Coffee,
  Info
} from 'lucide-react';
import { MENU_ITEMS, MERCHANDISE } from './constants';
import { MenuItem, Merchandise, CartItem } from './types';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedMerch, setSelectedMerch] = useState<Merchandise | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  // Intersection Observer for active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('section[id]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addToCart = (item: Merchandise) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen selection:bg-white selection:text-brand-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button 
            onClick={() => scrollTo('home')}
            className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity"
          >
            SLUB
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium uppercase tracking-widest">
            <button onClick={() => scrollTo('home')} className={`hover:text-white transition-colors ${activeSection === 'home' ? 'text-white' : 'text-white/50'}`}>Home</button>
            <button onClick={() => scrollTo('products')} className={`hover:text-white transition-colors ${activeSection === 'products' ? 'text-white' : 'text-white/50'}`}>Product</button>
            <button onClick={() => scrollTo('menu')} className={`hover:text-white transition-colors ${activeSection === 'menu' ? 'text-white' : 'text-white/50'}`}>Menu</button>
            <button onClick={() => scrollTo('profile')} className={`hover:text-white transition-colors ${activeSection === 'profile' ? 'text-white' : 'text-white/50'}`}>Profile</button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <ShoppingBag size={20} />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-white text-brand-dark text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-dark pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col space-y-8 text-2xl font-bold uppercase tracking-tighter">
              <button onClick={() => scrollTo('home')} className="text-left">Home</button>
              <button onClick={() => scrollTo('products')} className="text-left">Product</button>
              <button onClick={() => scrollTo('menu')} className="text-left">Menu</button>
              <button onClick={() => scrollTo('profile')} className="text-left">Profile</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000" 
            alt="Coffee Shop"
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark to-brand-dark" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-9xl font-black tracking-tighter mb-6"
          >
            SLUB
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light tracking-wide"
          >
            Artisan coffee, curated merchandise, and a space designed for the modern minimalist.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button onClick={() => scrollTo('menu')} className="btn-primary w-full sm:w-auto">Explore Menu</button>
            <button onClick={() => scrollTo('products')} className="btn-outline w-full sm:w-auto">Shop Merch</button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-px h-12 bg-white/20 mx-auto" />
        </motion.div>
      </section>

      {/* Profile Section */}
      <section id="profile" className="py-24 px-6 bg-brand-grey/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
              <User size={14} />
              <span>Biography</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">THE SLUB STORY</h2>
            <div className="space-y-6 text-white/60 leading-relaxed font-light">
              <p>
                Founded in 2024, SLUB was born from a simple desire: to strip away the noise and focus on the essence of coffee culture. We believe in the beauty of monochrome, the precision of a perfect brew, and the community that forms around it.
              </p>
              <p>
                Our space is more than just a cafe; it's a curated experience. Every bean is sourced with ethical integrity, every garment in our merchandise line is crafted for longevity, and every interaction is designed to be meaningful.
              </p>
              <p>
                SLUB stands for "Simple Living, Urban Brewing." We are here for those who appreciate the finer details in a world of mass production.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square grayscale hover:grayscale-0 transition-all duration-700"
          >
            <img 
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=1000" 
              alt="Coffee Brewing"
              className="w-full h-full object-cover rounded-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-dark p-8 rounded-2xl border border-white/10 hidden md:block">
              <div className="text-4xl font-black mb-2">100%</div>
              <div className="text-xs text-white/40 uppercase tracking-widest">Arabica Beans</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
              <Coffee size={14} />
              <span>Menu Pricelist</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">OUR BREWS & BITES</h2>
          </div>

          <div className="space-y-20">
            {[
              'Classic Coffee', 
              'Coffee Latte', 
              'Coffee Mocktail', 
              'Mocktail', 
              'Non Coffee', 
              'Tea', 
              'Main Course', 
              'Snack\'s', 
              'Additional'
            ].map((category) => {
              const items = MENU_ITEMS.filter(item => item.category === category);
              if (items.length === 0) return null;

              return (
                <div key={category}>
                  <h3 className="text-2xl font-bold tracking-widest uppercase mb-8 border-l-4 border-white pl-4">
                    {category}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-x-16 gap-y-8">
                    {items.map((item) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group flex justify-between items-end border-b border-white/10 pb-4 hover:border-white/30 transition-colors"
                      >
                        <div>
                          <h4 className="text-xl font-bold mb-1 group-hover:text-white transition-colors">{item.name}</h4>
                          <p className="text-sm text-white/40 font-light">{item.description}</p>
                        </div>
                        <div className="text-lg font-mono tracking-tighter">
                          {formatPrice(item.price)}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 px-6 bg-brand-grey/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center space-x-2 text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
                <ShoppingBag size={14} />
                <span>Merchandise</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">SLUB WEAR</h2>
            </div>
            <p className="text-white/40 max-w-md font-light">
              Limited edition drops designed for comfort and style. Each piece reflects our commitment to minimalist aesthetics.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MERCHANDISE.map((item) => (
              <motion.div 
                key={item.id}
                whileHover={{ y: -10 }}
                className="group bg-brand-dark border border-white/5 rounded-2xl overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden bg-brand-grey/20 relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <button 
                    onClick={() => setSelectedMerch(item)}
                    className="absolute bottom-4 left-4 right-4 bg-white text-brand-dark py-3 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                  >
                    View Details
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="font-mono text-sm">{formatPrice(item.price)}</span>
                  </div>
                  <p className="text-sm text-white/40 font-light mb-6 line-clamp-1">{item.description}</p>
                  <button 
                    onClick={() => addToCart(item)}
                    className="w-full py-3 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-brand-dark transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Address Section */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center space-x-2 text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
              <MapPin size={14} />
              <span>Location</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tighter mb-6">VISIT THE STORE</h2>
            <p className="text-xl text-white/60 font-light mb-8">
              Jl. Senopati No. 45, Kebayoran Baru,<br />
              Jakarta Selatan, 12110
            </p>
            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Mon - Fri</span>
                <span>08:00 - 22:00</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-white/40">Sat - Sun</span>
                <span>09:00 - 23:00</span>
              </div>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 mt-10 text-sm font-bold uppercase tracking-widest hover:text-white/60 transition-colors"
            >
              <span>Get Directions</span>
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="h-[400px] bg-brand-grey/20 rounded-2xl overflow-hidden grayscale border border-white/10">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273678385412!2d106.8058223!3d-6.2276061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d30000001%3A0x1234567890abcdef!2sSenopati!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-white text-brand-dark text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 uppercase">Join the Culture</h2>
          <p className="text-lg mb-12 font-medium opacity-60">
            Get exclusive access to new drops, brewing workshops, and special events.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollTo('products')}
              className="w-full sm:w-auto px-10 py-4 bg-brand-dark text-white font-bold uppercase tracking-widest hover:bg-brand-grey transition-colors"
            >
              Shop Now
            </button>
            <a 
              href="https://instagram.com/slubcafe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4 border-2 border-brand-dark font-bold uppercase tracking-widest hover:bg-brand-dark hover:text-white transition-all"
            >
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-brand-dark border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <div className="text-3xl font-black tracking-tighter mb-4">SLUB</div>
            <p className="text-white/30 text-sm font-light">© 2026 SLUB Coffee & Wear. All rights reserved.</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <a 
              href="https://instagram.com/slubcafe" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center space-x-4 px-8 py-4 border border-white/10 rounded-full hover:bg-white hover:text-brand-dark transition-all duration-500"
            >
              <span className="text-xs font-bold uppercase tracking-[0.3em]">Find us on Instagram</span>
              <Instagram size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <div className="text-[10px] text-white/20 uppercase tracking-[0.5em]">@slubcafe</div>
          </div>
        </div>
      </footer>

      {/* Merchandise Detail Modal */}
      <AnimatePresence>
        {selectedMerch && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMerch(null)}
              className="absolute inset-0 bg-brand-dark/95 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-brand-dark border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedMerch(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-brand-dark/50 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="grid md:grid-cols-2 h-full max-h-[90vh] overflow-y-auto md:overflow-hidden">
                <div className="aspect-[4/5] md:aspect-auto bg-brand-grey/20">
                  <img 
                    src={selectedMerch.image} 
                    alt={selectedMerch.name}
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-2 text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
                    <Info size={14} />
                    <span>Product Details</span>
                  </div>
                  <h2 className="text-4xl font-bold tracking-tighter mb-2">{selectedMerch.name}</h2>
                  <div className="text-2xl font-mono mb-8">{formatPrice(selectedMerch.price)}</div>
                  
                  <p className="text-white/60 font-light mb-8 leading-relaxed">
                    {selectedMerch.description}
                  </p>
                  
                  <div className="space-y-4 mb-10">
                    {selectedMerch.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center space-x-3 text-sm text-white/80">
                        <ChevronRight size={14} className="text-white/30" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => {
                      addToCart(selectedMerch);
                      setSelectedMerch(null);
                    }}
                    className="w-full py-5 bg-white text-brand-dark font-bold uppercase tracking-widest hover:bg-brand-light transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[110] bg-brand-dark/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md z-[120] bg-brand-dark border-l border-white/10 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-bold tracking-tighter uppercase">Shopping Cart</h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 pr-2">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-white/30 space-y-4">
                    <ShoppingBag size={48} strokeWidth={1} />
                    <p className="uppercase tracking-widest text-xs">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-20 h-24 bg-brand-grey/20 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between mb-1">
                          <h3 className="font-bold text-sm uppercase tracking-wider">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-white/20 hover:text-white transition-colors">
                            <X size={14} />
                          </button>
                        </div>
                        <div className="text-xs text-white/40 mb-3">Qty: {item.quantity}</div>
                        <div className="font-mono text-sm">{formatPrice(item.price * item.quantity)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-8 border-t border-white/10 mt-auto">
                  <div className="flex justify-between items-end mb-6">
                    <span className="text-xs uppercase tracking-[0.3em] text-white/40">Total</span>
                    <span className="text-2xl font-bold tracking-tighter">{formatPrice(cartTotal)}</span>
                  </div>
                  <button 
                    onClick={() => {
                      alert('Proceeding to checkout...');
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                    className="w-full py-5 bg-white text-brand-dark font-bold uppercase tracking-widest hover:bg-brand-light transition-colors flex items-center justify-center space-x-3"
                  >
                    <span>Checkout Now</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
