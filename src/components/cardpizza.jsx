import React from "react";

const CardPizza = ({ nombre, precio, descripcion, imagen, ingredientes }) => {
  return (
    <div className="card">
      <img src={imagen} alt={nombre} width="250" />
      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      <h4>Ingredientes:</h4>
      <ul>
        {ingredientes.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ul>
      <p>
        <b>Precio: ${precio}</b>
      </p>
    </div>
  );
};

export default CardPizza;
