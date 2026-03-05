import React from "react";

const CartSummary = ({ cart }) => {
  return (
    <div>
      <h3>Cart Summary</h3>
      <p data-testid="cart-count">
        Items in Cart: {cart.length}
      </p>
    </div>
  );
};

export default CartSummary;