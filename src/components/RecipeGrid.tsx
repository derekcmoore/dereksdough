import { Link } from "react-router-dom";
import styles from "./RecipeGrid.module.scss";
import { recipes, type Recipe } from "../data/recipes";

function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/recipes/${recipe.slug}`} className={styles.card}>
      <img
        src={recipe.photo.src}
        alt={recipe.photo.alt}
        className={`loaf-photo ${styles.photo}`}
        loading="lazy"
      />
      <h3>{recipe.name}</h3>
      <p className={styles.summary}>{recipe.summary}</p>
      <p className={styles.time}>{recipe.totalTime}</p>
    </Link>
  );
}

function RecipeGrid({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`${styles.grid} ${wide ? styles.wide : ""}`}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.slug} recipe={recipe} />
      ))}
    </div>
  );
}

export default RecipeGrid;
