import React from "react";
import { pizzas } from "../pizzas"; // importa tu array de pizzas
import CardPizza from "./CardPizza";

const Home = () => {
  return (
    <div className="home">
      <h1>🍕 Nuestras Pizzas</h1>
      <div className="pizzas-grid">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            nombre={pizza.name}
            precio={pizza.price}
            descripcion={pizza.desc}
            imagen={pizza.img}
            ingredientes={pizza.ingredients}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
