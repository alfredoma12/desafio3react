import React from "react";

const CardPizza = ({ pizza }) => {
  if (!pizza) return null;

  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <img src={pizza.img} className="card-img-top" alt={pizza.name} />
      <div className="card-body">
        <h5 className="card-title">{pizza.name}</h5>
        <p className="card-text">{pizza.desc}</p>
        <p><strong>Precio:</strong> ${pizza.price}</p>
        <p><strong>Ingredientes:</strong> {pizza.ingredients.join(", ")}</p>
        <button className="btn btn-primary">Añadir al carrito</button>
      </div>
    </div>
  );
};

export default CardPizza;
