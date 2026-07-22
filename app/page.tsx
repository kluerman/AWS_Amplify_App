"use client";

import { useState, useEffect } from "react";
import "./../app/app.css";
import { Amplify } from "aws-amplify";
import outputs from "@/amplify_outputs.json";
import "@aws-amplify/ui-react/styles.css";

Amplify.configure(outputs);

type Meal = { id: string; name: string; description?: string; portions: number };

const initialMeals: Meal[] = [
  { id: "1", name: "Spaghetti Bolognese", portions: 1 },
  { id: "2", name: "Chicken Caesar Salad", portions: 1 },
  { id: "3", name: "Sushi Platter", portions: 1 },
  { id: "4", name: "Vegetable Stir-fry", portions: 1 },
  { id: "5", name: "Beef Tacos", portions: 1 },
  { id: "6", name: "Margherita Pizza", portions: 1 },
  { id: "7", name: "Grilled Salmon", portions: 1 },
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
