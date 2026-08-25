import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import FoodItem from "./components/FoodItem";
import ErrorMessage from "./components/ErrorMessage";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";

function App() {
  const [foodItems, setFoodItems] = useState([
    "Salad",
    "Green Veg",
    "Roti M",
  ]);

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      const newFoodItem = event.target.value;

      if (newFoodItem.trim() !== "") {
        const newItems = [...foodItems, newFoodItem];
        setFoodItems(newItems);
        event.target.value = "";
      }
    }
  };

  return (
    <>
      <Container>
        <h1 className="food">Food Items</h1>

        <ErrorMessage foodItems={foodItems} />

        <FoodInput handleKeyDown={onKeyDown} />

        <FoodItem foodItems={foodItems} />
      </Container>
    </>
  );
}

export default App;