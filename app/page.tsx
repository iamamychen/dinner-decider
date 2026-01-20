"use client";

import { useState } from "react";

type AppState = "start" | "spinning" | "dine-in-or-out" | "recipe-result" | "dining-out-location" | "restaurant-result";

interface Recipe {
  name: string;
  ingredients: string[];
}

interface Restaurant {
  name: string;
  type: "walking" | "mta";
  reservationMethod: "none" | "call" | "online";
}

const initialRecipes: Recipe[] = [
  { name: "Spaghetti Carbonara", ingredients: ["Pasta", "Eggs", "Parmesan", "Pancetta", "Black pepper"] },
  { name: "Chicken Stir Fry", ingredients: ["Chicken breast", "Bell peppers", "Soy sauce", "Garlic", "Rice"] },
  { name: "Tacos", ingredients: ["Ground beef", "Taco shells", "Lettuce", "Cheese", "Salsa"] },
  { name: "Salmon with Vegetables", ingredients: ["Salmon fillets", "Asparagus", "Lemon", "Olive oil", "Garlic"] },
  { name: "Homemade Pizza", ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Pepperoni", "Basil"] },
  { name: "Thai Green Curry", ingredients: ["Coconut milk", "Green curry paste", "Chicken", "Bamboo shoots", "Rice"] },
  { name: "Burgers", ingredients: ["Ground beef", "Burger buns", "Lettuce", "Tomato", "Cheese", "Onion"] },
  { name: "Mushroom Risotto", ingredients: ["Arborio rice", "Mushrooms", "White wine", "Parmesan", "Vegetable broth"] },
  { name: "Sheet Pan Fajitas", ingredients: ["Chicken", "Bell peppers", "Onion", "Fajita seasoning", "Tortillas"] },
  { name: "Pasta Primavera", ingredients: ["Pasta", "Zucchini", "Cherry tomatoes", "Garlic", "Parmesan"] },
];

const initialRestaurants: Restaurant[] = [
  { name: "Corner Bistro", type: "walking", reservationMethod: "none" },
  { name: "Sal's Pizza", type: "walking", reservationMethod: "none" },
  { name: "Thai Garden", type: "walking", reservationMethod: "call" },
  { name: "The Olive Branch", type: "walking", reservationMethod: "online" },
  { name: "Sushi Palace", type: "mta", reservationMethod: "online" },
  { name: "Casa Maria", type: "mta", reservationMethod: "call" },
  { name: "Golden Dragon", type: "mta", reservationMethod: "none" },
  { name: "Le Petit Cafe", type: "mta", reservationMethod: "online" },
];

export default function Home() {
  const [appState, setAppState] = useState<AppState>("start");
  const [isSpinning, setIsSpinning] = useState(false);
  const [dineChoice, setDineChoice] = useState<"in" | "out" | null>(null);
  const [locationChoice, setLocationChoice] = useState<"walking" | "mta" | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [recipes] = useState<Recipe[]>(initialRecipes);
  const [restaurants] = useState<Restaurant[]>(initialRestaurants);

  const spinForDineInOrOut = () => {
    setIsSpinning(true);
    setAppState("spinning");

    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      setDineChoice(Math.random() > 0.5 ? "in" : "out");
      spins++;

      if (spins >= maxSpins) {
        clearInterval(interval);
        const finalChoice = Math.random() > 0.5 ? "in" : "out";
        setDineChoice(finalChoice);
        setIsSpinning(false);
        setAppState("dine-in-or-out");
      }
    }, 100);
  };

  const spinForRecipe = () => {
    setIsSpinning(true);

    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
      setSelectedRecipe(randomRecipe);
      spins++;

      if (spins >= maxSpins) {
        clearInterval(interval);
        const finalRecipe = recipes[Math.floor(Math.random() * recipes.length)];
        setSelectedRecipe(finalRecipe);
        setIsSpinning(false);
        setAppState("recipe-result");
      }
    }, 100);
  };

  const spinForLocation = () => {
    setIsSpinning(true);

    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      setLocationChoice(Math.random() > 0.5 ? "walking" : "mta");
      spins++;

      if (spins >= maxSpins) {
        clearInterval(interval);
        const finalLocation = Math.random() > 0.5 ? "walking" : "mta";
        setLocationChoice(finalLocation);
        setIsSpinning(false);
        setAppState("dining-out-location");
      }
    }, 100);
  };

  const spinForRestaurant = () => {
    setIsSpinning(true);
    const filteredRestaurants = restaurants.filter(r => r.type === locationChoice);

    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomRestaurant = filteredRestaurants[Math.floor(Math.random() * filteredRestaurants.length)];
      setSelectedRestaurant(randomRestaurant);
      spins++;

      if (spins >= maxSpins) {
        clearInterval(interval);
        const finalRestaurant = filteredRestaurants[Math.floor(Math.random() * filteredRestaurants.length)];
        setSelectedRestaurant(finalRestaurant);
        setIsSpinning(false);
        setAppState("restaurant-result");
      }
    }, 100);
  };

  const startOver = () => {
    setAppState("start");
    setDineChoice(null);
    setLocationChoice(null);
    setSelectedRecipe(null);
    setSelectedRestaurant(null);
    setIsSpinning(false);
  };

  const getReservationText = (method: "none" | "call" | "online") => {
    switch (method) {
      case "none": return "No reservation needed - just walk in!";
      case "call": return "Call to make a reservation";
      case "online": return "Easy online reservation";
    }
  };

  const chooseDineIn = () => {
    setDineChoice("in");
    setAppState("dine-in-or-out");
  };

  const chooseDineOut = () => {
    setDineChoice("out");
    setAppState("dine-in-or-out");
  };

  // Start Screen
  if (appState === "start") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <h1
            className="mb-2 text-4xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            Dinner Decider
          </h1>
          <p className="mb-2 text-lg" style={{ color: "var(--text-secondary)" }}>
            for Amy & Casey
          </p>
          <p className="mb-8 text-base" style={{ color: "var(--text-secondary)" }}>
            What&apos;s the plan tonight?
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={chooseDineIn}
              className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--success)" }}
            >
              Dining In
            </button>
            <button
              onClick={chooseDineOut}
              className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--primary)" }}
            >
              Dining Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const chooseWalking = () => {
    setLocationChoice("walking");
    setAppState("dining-out-location");
  };

  const chooseMTA = () => {
    setLocationChoice("mta");
    setAppState("dining-out-location");
  };

  // Dine In - Spin screen
  if (appState === "dine-in-or-out" && dineChoice === "in") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <p className="mb-2 text-sm uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            Dining In Tonight
          </p>
          <h2
            className="mb-6 text-3xl font-bold"
            style={{ color: "var(--success)" }}
          >
            What are we making?
          </h2>

          <button
            onClick={spinForRecipe}
            className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{ backgroundColor: "var(--success)" }}
          >
            Spin the Wheel!
          </button>

          <button
            onClick={startOver}
            className="mt-4 block w-full text-sm underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  // Dine Out - Choose location
  if (appState === "dine-in-or-out" && dineChoice === "out") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <p className="mb-2 text-sm uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            Dining Out Tonight
          </p>
          <h2
            className="mb-6 text-3xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            How are we getting there?
          </h2>

          <div className="flex flex-col gap-4">
            <button
              onClick={chooseWalking}
              className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--primary)" }}
            >
              Walking Distance
            </button>
            <button
              onClick={chooseMTA}
              className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Take the MTA
            </button>
          </div>

          <button
            onClick={startOver}
            className="mt-4 block w-full text-sm underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  // Recipe Result
  if (appState === "recipe-result" && selectedRecipe) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <p className="mb-2 text-sm uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            Tonight&apos;s dinner is...
          </p>
          <h2
            className="mb-6 text-3xl font-bold"
            style={{ color: "var(--success)" }}
          >
            {selectedRecipe.name}
          </h2>

          <div
            className="mb-6 rounded-2xl p-4 text-left"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
              Ingredients
            </p>
            <ul className="space-y-1">
              {selectedRecipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                  <span style={{ color: "var(--success)" }}>•</span>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={spinForRecipe}
            className="mb-2 rounded-full px-6 py-3 text-base font-bold text-white transition-all hover:scale-105"
            style={{ backgroundColor: "var(--accent)" }}
          >
            Spin Again
          </button>

          <button
            onClick={startOver}
            className="mt-2 block w-full text-sm underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  // Dining Out Location - Spin screen
  if (appState === "dining-out-location") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <p className="mb-2 text-sm uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            {locationChoice === "walking" ? "Walking Distance" : "Taking the MTA"}
          </p>
          <h2
            className="mb-6 text-3xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            Where are we eating?
          </h2>

          <button
            onClick={spinForRestaurant}
            className="rounded-full px-8 py-4 text-xl font-bold text-white transition-all hover:scale-105 hover:shadow-lg"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Spin the Wheel!
          </button>

          <button
            onClick={startOver}
            className="mt-4 block w-full text-sm underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  // Restaurant Result
  if (appState === "restaurant-result" && selectedRestaurant) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl p-8 text-center shadow-xl glass-card"
        >
          <p className="mb-2 text-sm uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            Tonight you&apos;re eating at...
          </p>
          <h2
            className="mb-2 text-3xl font-bold"
            style={{ color: "var(--primary)" }}
          >
            {selectedRestaurant.name}
          </h2>
          <p className="mb-6 text-base" style={{ color: "var(--text-secondary)" }}>
            {locationChoice === "walking" ? "Walking distance" : "Take the MTA"}
          </p>

          <div
            className="mb-6 rounded-2xl p-4"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
          >
            <p className="text-sm font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
              Reservation
            </p>
            <p className="mt-1 text-base font-medium" style={{ color: "var(--text-primary)" }}>
              {getReservationText(selectedRestaurant.reservationMethod)}
            </p>
          </div>

          <button
            onClick={spinForRestaurant}
            className="mb-2 rounded-full px-6 py-3 text-base font-bold text-white transition-all hover:scale-105"
            style={{ backgroundColor: "var(--accent)" }}
          >
            Spin Again
          </button>

          <button
            onClick={startOver}
            className="mt-2 block w-full text-sm underline"
            style={{ color: "var(--text-secondary)" }}
          >
            Start over
          </button>
        </div>
      </div>
    );
  }

  return null;
}
