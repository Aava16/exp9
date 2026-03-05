import React, { useState } from "react";
import ProductCard from "./ProductCard";
import CartSummary from "./CartSummary";

const ProductList = () => {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
  ];

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleClearCart = () => {
    setCart([]);
  }

  return (
    <>
      <h2>Products</h2>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
        />
      ))}
      <CartSummary cart={cart} />
      <button onClick = {handleClearCart} data-testid="clear-cart-btn" >Clear Cart</button>
    </>
  );
};

export default ProductList;