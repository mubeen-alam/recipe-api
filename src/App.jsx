import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import RecipeCard from "./components/RecipeCard.jsx";

function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/recipes")
      .then((response) => {
        setRecipes(response.data.recipes);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="container">
      <h1>Recipe Website</h1>

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            image={recipe.image}
            name={recipe.name}
            cuisine={recipe.cuisine}
            rating={recipe.rating}
            prepTime={recipe.prepTimeMinutes}
          />
        ))}
      </div>
    </div>
  );
}

export default App;