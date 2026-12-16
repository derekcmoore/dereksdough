import { Link } from "react-router-dom";
import styles from "./About.module.scss";
import usePageTitle from "../hooks/usePageTitle";
import { journey } from "../data/journey";

function About() {
  usePageTitle("About");

  return (
    <div className="page">
      <header className={styles.header}>
        <h1>Five weeks of sourdough</h1>
        <p className="lede">
          I started baking sourdough in April 2024 and filmed every loaf. The
          first one had a dark crust and a single cross cut in the top. By day
          36 they had tall ears and an open crumb. Here's everything in between.
        </p>
      </header>

      <ol className={styles.timeline}>
        {journey.map((bake) => (
          <li key={bake.day} className={styles.bake}>
            <img
              src={bake.photo}
              alt={`The loaf from day ${bake.day}`}
              className={`loaf-photo ${styles.bakePhoto}`}
              loading="lazy"
            />
            <div>
              <h2>Day {bake.day}</h2>
              <p className={styles.bakeDate}>{bake.date}, 2024</p>
              <p>{bake.note}</p>
              {bake.recipeSlug && (
                <Link to={`/recipes/${bake.recipeSlug}`} className={`text-link ${styles.recipeLink}`}>
                  Get the recipe
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>

      <section className={styles.cta}>
        <h2>Want to try it?</h2>
        <p>Start with the classic loaf. Everything else builds on it.</p>
        <Link to="/recipes/classic-sourdough" className="button">
          Make the classic loaf
        </Link>
      </section>
    </div>
  );
}

export default About;
