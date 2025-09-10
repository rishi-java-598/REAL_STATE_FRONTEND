import React, { useEffect, useState } from 'react';
import styles  from './styles.module.css';

import { CartModal } from './CartModal';
import { Home, ShoppingCart} from 'lucide-react';


export  const Header = ({ cartCount }) => {

      const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <a href="/" className={styles.logo}>
          <Home size={24} />
          RealEstate Pro
        </a>
        <nav className={styles.headerNav}>
          <button 
            className={styles.cartButton}
        onClick={() => setIsCartOpen(true)}
          >
           
            <ShoppingCart size={16} />
            Cart
            {cartCount > 0 && (
              <div className={styles.cartBadge}>
                {cartCount}
              </div>
            )}
          </button>
        </nav>
          {isCartOpen && (
        <CartModal onClose={()=>setIsCartOpen(false)} />
      )}
      </div>
    </header>
  );
};
