import { Link, useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
import "./Cart.css";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    completePurchase
  } = useGame();

  const navigate = useNavigate();

  const total = cart.reduce((sum, g) => sum + g.price * g.quantity, 0);
  const itemCount = cart.reduce((sum, g) => sum + g.quantity, 0);

  function handleConfirmPurchase() {
    completePurchase();
    navigate("/library");
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/">Browse the store</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((game) => (
              <div key={game.id} className="cart-item">
                <img src={game.image} alt={game.title} />

                <div className="cart-info">
                  <h3>{game.title}</h3>

                  <p>
                    ${game.price.toFixed(2)} × {game.quantity} ={" "}
                    <strong>${(game.price * game.quantity).toFixed(2)}</strong>
                  </p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(game.id)}>-</button>
                    <span>{game.quantity}</span>
                    <button onClick={() => increaseQuantity(game.id)}>+</button>
                  </div>

                  <button className="gift-btn">Send as Gift</button>

                  <button onClick={() => removeFromCart(game.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <span>
              Items: <strong>{itemCount}</strong>
            </span>
            <span>
              Total: <strong>${total.toFixed(2)}</strong>
            </span>
          </div>

          <button className="confirm-btn" onClick={handleConfirmPurchase}>
            Confirm Purchase
          </button>
        </>
      )}
    </div>
  );
}
