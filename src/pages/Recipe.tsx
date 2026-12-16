import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./Recipe.module.scss";
import NotFound from "./NotFound";
import usePageTitle from "../hooks/usePageTitle";
import { findRecipe, recipes, type Recipe as RecipeData } from "../data/recipes";

const batchSizes = [1, 2, 3];

function RecipeView({ recipe }: { recipe: RecipeData }) {
  const [batch, setBatch] = useState(1);
  usePageTitle(recipe.name);

  const { makes } = recipe;
  const flourTotal = recipe.ingredients
    .filter((ingredient) => ingredient.flour)
    .reduce((sum, ingredient) => sum + ingredient.grams, 0);
  const next = recipes[(recipes.indexOf(recipe) + 1) % recipes.length];

  return (
    <article className="page">
      <Link to="/recipes" className={`text-link ${styles.backLink}`}>
        All recipes
      </Link>

      <header className={styles.header}>
        <img
          src={recipe.photo.src}
          alt={recipe.photo.alt}
          className={`loaf-photo ${styles.headerPhoto}`}
        />
        <div>
          <h1>{recipe.name}</h1>
          <p className="lede">{recipe.summary}</p>
          <dl className={styles.facts}>
            <div>
              <dt>Makes</dt>
              <dd>
                {makes.count} {makes.unit}
              </dd>
            </div>
            <div>
              <dt>Total time</dt>
              <dd>{recipe.totalTime}</dd>
            </div>
            <div>
              <dt>Hands-on</dt>
              <dd>{recipe.handsOn}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className={styles.body}>
        <section aria-labelledby="ingredients-heading">
          <h2 id="ingredients-heading">Ingredients</h2>

          <div className={styles.batch} role="group" aria-label="How many to make">
            {batchSizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={batch === size}
                onClick={() => setBatch(size)}
              >
                {size} {size === 1 ? makes.unit : makes.plural}
              </button>
            ))}
          </div>

          <table className={styles.ingredients}>
            <thead>
              <tr>
                <th scope="col">Ingredient</th>
                <th scope="col">Weight</th>
                {recipe.showBakersPercent && <th scope="col">Baker's %</th>}
              </tr>
            </thead>
            <tbody>
              {recipe.ingredients.map((ingredient) => (
                <tr key={ingredient.name}>
                  <th scope="row">
                    {ingredient.name}
                    {ingredient.note && (
                      <span className={styles.ingredientNote}>{ingredient.note}</span>
                    )}
                  </th>
                  <td>{Math.round(ingredient.grams * batch)} g</td>
                  {recipe.showBakersPercent && (
                    <td>{Math.round((ingredient.grams / flourTotal) * 100)}%</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {recipe.showBakersPercent && (
            <p className={styles.smallPrint}>
              Baker's percentages compare each ingredient to the total flour, so
              the recipe scales to any size.
            </p>
          )}

          <img
            src={recipe.crumb.src}
            alt={recipe.crumb.alt}
            className={styles.crumbPhoto}
            loading="lazy"
          />
        </section>

        <section aria-labelledby="method-heading">
          <h2 id="method-heading">Method</h2>
          <ol className={styles.steps}>
            {recipe.steps.map((step) => (
              <li key={step.title} className={styles.step}>
                <div className={styles.stepHead}>
                  <h3>{step.title}</h3>
                  {step.time && <span className={styles.stepTime}>{step.time}</span>}
                </div>
                <p>{step.body}</p>
                {step.photo && (
                  <img
                    src={step.photo.src}
                    alt={step.photo.alt}
                    className={styles.stepPhoto}
                    loading="lazy"
                  />
                )}
              </li>
            ))}
          </ol>

          <h2>Notes</h2>
          <ul className={styles.notes}>
            {recipe.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </div>

      <Link to={`/recipes/${next.slug}`} className={styles.next}>
        <img src={next.photo.src} alt="" className={`loaf-photo ${styles.nextPhoto}`} loading="lazy" />
        <span>
          <span className={styles.nextLabel}>Next recipe</span>
          <span className={styles.nextName}>{next.name}</span>
        </span>
      </Link>
    </article>
  );
}

function Recipe() {
  const recipe = findRecipe(useParams().slug);

  if (!recipe) return <NotFound />;

  // Keyed so the batch size resets when moving to another recipe.
  return <RecipeView key={recipe.slug} recipe={recipe} />;
}

export default Recipe;
