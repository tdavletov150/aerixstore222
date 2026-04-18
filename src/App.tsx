import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import CartDrawer from './components/CartDrawer';
import FloatingDirect from './components/FloatingDirect';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans">
        <Header />
        <main>
          <Hero />
          <ProductGrid />
        </main>
        <Footer />
        <ChatWidget />
        <FloatingDirect />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
