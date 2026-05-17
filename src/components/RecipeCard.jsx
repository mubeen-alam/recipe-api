function RecipeCard(props) {
  return (
    <div className="recipe-card">
      <img src={props.image} alt={props.name} />

      <h3>{props.name}</h3>

      <p className="cuisine">{props.cuisine}</p>

      <p className="rating">⭐ {props.rating}</p>

      <p className="time">⏱️ {props.prepTime} Minutes</p>

      <button>View Recipe</button>
    </div>
  );
}

export default RecipeCard;