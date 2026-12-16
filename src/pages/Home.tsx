import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import styles from "./Home.module.scss";
import RecipeGrid from "../components/RecipeGrid";
import usePageTitle from "../hooks/usePageTitle";
import { journey } from "../data/journey";
import { primarySocial } from "../data/site";
import heroLoaf from "../assets/photos/hero-loaf.webp";

function Home() {
  usePageTitle();

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div>
          <h1>Sourdough, start to finish.</h1>
          <p className="lede">
            Loaves from my home oven, filmed from feeding the starter to the
            first slice. Here's how to make them.
          </p>
          <div className={styles.actions}>
            <Link to="/recipes" className="button">
              See the recipes
            </Link>
            <a
              href={primarySocial.url}
              className="button secondary"
              target="_blank"
              rel="noreferrer"
            >
              Watch on {primarySocial.name}
            </a>
          </div>
        </div>
        <img
          src={heroLoaf}
          alt="Round sourdough loaf with a tall ear and leaf scoring, seen from above"
          className={`loaf-photo ${styles.heroLoaf}`}
        />
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHead}>
          <h2>Recipes</h2>
          <Link to="/recipes" className="text-link">
            All recipes
          </Link>
        </div>
        <RecipeGrid />
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.sectionHead}`}>
          <div>
            <h2>Five weeks of sourdough</h2>
            <p>Ten loaves between April 11 and May 16, 2024.</p>
          </div>
          <Link to="/about" className="text-link">
            See every bake
          </Link>
        </div>
        <ol className={styles.strip}>
          {journey.map((bake, index) => (
            <li
              key={bake.day}
              style={{ "--rise": index / (journey.length - 1) } as CSSProperties}
            >
              <img src={bake.photo} alt={bake.note} className="loaf-photo" loading="lazy" />
              <span className={styles.stripDay}>Day {bake.day}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.followBand}>
        <div className={`container ${styles.followInner}`}>
          <h2>New bakes go up on {primarySocial.name} first.</h2>
          <a href={primarySocial.url} className="button" target="_blank" rel="noreferrer">
            Follow {primarySocial.handle}
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
