
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, checkOut } from '../store/cartSlice';
import styles from './styles.module.css';

export const CartModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const { items: cartItems } = useSelector((state) => state.cart);

  const handleRemoveFromCart = (propertyId) => {
    dispatch(removeFromCart(propertyId));
    
  };

  const totalValue = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>Shopping Cart ({cartItems.length})</h2>
          <button onClick={onClose} className={styles.closeButton}>
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className={styles.emptyCartMessage}>Your cart is empty</div>
        ) : (
          <>
            <div className={styles.cartItems}>
              {cartItems.map((item) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemDetails}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className={styles.itemImage}
                    />
                    <div className={styles.itemInfo}>
                      <div className={styles.itemName}>{item.name}</div>
                      <div className={styles.itemLocation}>
                        {item.city} • {item.type}
                      </div>
                      <div className={styles.itemPrice}>
                        ₹{item.price.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFromCart(item.id)}
                    className={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.totalValue}>
              <span>Total Value:</span>
              <span className={styles.totalPrice}>
                ₹{totalValue.toLocaleString()}
              </span>
            </div>

            <button
              className={styles.checkoutButton}
              onClick={() => {
                dispatch(checkOut());
                onClose();
              }}
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
};
