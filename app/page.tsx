"use client";

import { useState, useEffect } from "react";
import "./../app/app.css";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import "@aws-amplify/ui-react/styles.css";

Amplify.configure(outputs);

type Meal = { id: string; name: string; description?: string };

const initialMeals: Meal[] = [
  { id: "1", name: "Spaghetti Bolognese" },
  { id: "2", name: "Chicken Caesar Salad" },
  { id: "3", name: "Sushi Platter" },
  { id: "4", name: "Vegetable Stir-fry" },
  { id: "5", name: "Beef Tacos" },
  { id: "6", name: "Margherita Pizza" },
  { id: "7", name: "Grilled Salmon" },
];

export default function App() {
  const [meals, setMeals] = useState<Meal[]>([]);

  useEffect(() => {
    setMeals(initialMeals);
  }, []);

  return (
    <main>
      <h1>My meals</h1>
      <ul>
        {meals.map((meal) => (
          <li key={meal.id}>{meal.name}</li>
        ))}
      </ul>
      <div>
        🥗 Liste mit 7 Gerichten angezeigt.
      </div>
    </main>
  );
}
