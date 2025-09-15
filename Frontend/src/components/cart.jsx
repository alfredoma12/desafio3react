import React, { useState } from "react";
import { pizzaCart } from "../pizzas";
import "./Cart.css";


const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  // Aumentar cantidad
  const increase = (id) => {
    setCart((prev) =>
      prev.map((pizza) =>
        pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
      )
    );
  };

  // Disminuir cantidad
  const decrease = (id) => {
    setCart((prev) =>
      prev
        .map((pizza) =>
          pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
        )
        .filter((pizza) => pizza.count > 0) // elimina si llega a 0
    );
  };

  // Calcular total
  const total = cart.reduce((acc, pizza) => acc + pizza.price * pizza.count, 0);

  return (
    <div className="cart">
      <h1>🛒 Carrito de Compras</h1>
      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <div>
          {cart.map((pizza) => (
            <div key={pizza.id} className="cart-item">
              <img src={pizza.img} alt={pizza.name} width="80" />
              <h3>{pizza.name}</h3>
              <p>Precio: ${pizza.price}</p>
              <div className="cart-controls">
                <button onClick={() => decrease(pizza.id)}>-</button>
                <span>{pizza.count}</span>
                <button onClick={() => increase(pizza.id)}>+</button>
              </div>
              <p>Subtotal: ${pizza.price * pizza.count}</p>
            </div>
          ))}
          <h2>Total: ${total}</h2>
          <button className="pay-btn">Pagar</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
