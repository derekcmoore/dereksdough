import styles from "./Recipes.module.scss";
import RecipeGrid from "../components/RecipeGrid";
import usePageTitle from "../hooks/usePageTitle";

function Recipes() {
  usePageTitle("Recipes");

  return (
    <div className="page">
      <h1>Recipes</h1>
      <p className={`lede ${styles.lede}`}>
        Every loaf from the videos, written down. It's all weighed in grams, so
        a kitchen scale helps a lot.
      </p>
      <RecipeGrid wide />
    </div>
  );
}

export default Recipes;
