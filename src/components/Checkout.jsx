import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
import "./Checkout.css";

export default function Checkout() {
  const { cart, completePurchase } = useGame();
  const navigate = useNavigate();

  const total = cart.reduce((sum, g) => sum + g.price, 0);

  function handleConfirm() {
    completePurchase();
    navigate("/library");
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <h2>Checkout</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h2>Review Your Purchase</h2>
      <ul className="checkout-list">
        {cart.map((game) => (
          <li key={game.id}>
            {game.title} - ${game.price.toFixed(2)}
          </li>
        ))}
      </ul>
      <div className="checkout-summary">
        <span>Total: ${total.toFixed(2)}</span>
        <button onClick={handleConfirm}>Confirm Purchase</button>
      </div>
    </div>
  );
}
