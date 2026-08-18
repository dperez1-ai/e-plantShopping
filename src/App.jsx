import { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const cartItems = useSelector((state) => state.cart.items);

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleNavigation = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-brand" onClick={() => handleNavigation('home')}>
          Paradise Nursery
        </div>
        <nav className="navbar-links">
          <button onClick={() => handleNavigation('home')}>Home</button>
          <button onClick={() => handleNavigation('products')}>Plants</button>
          <button className="cart-link" onClick={() => handleNavigation('cart')}>
            <span className="cart-icon">&#128722;</span>
            <span className="cart-count">{calculateTotalQuantity()}</span>
          </button>
        </nav>
      </header>

      {currentPage === 'home' && (
        <AboutUs onGetStarted={() => handleNavigation('products')} />
      )}
      {currentPage === 'products' && <ProductList />}
      {currentPage === 'cart' && (
        <CartItem onContinueShopping={() => handleNavigation('products')} />
      )}
    </div>
  );
}

export default App;
