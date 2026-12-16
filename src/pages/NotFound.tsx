import { Link } from "react-router-dom";
import styles from "./NotFound.module.scss";
import usePageTitle from "../hooks/usePageTitle";
import oven from "../assets/icons/oven.svg";
import mascot from "../assets/logos/mascot.svg";

function NotFound() {
  usePageTitle("Page not found");

  return (
    <div className={`page ${styles.notFound}`}>
      <img src={oven} alt="" className={styles.oven} />
      <h1>This page is still in the oven</h1>
      <p className={`lede ${styles.lede}`}>Nothing's baked at this address. The recipes are ready, though.</p>
      <div className={styles.actions}>
        <Link to="/recipes" className="button">
          See the recipes
        </Link>
        <Link to="/" className="button secondary">
          Go home
        </Link>
      </div>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.roller}>
          <img src={mascot} alt="" className={`tumble ${styles.mascot}`} />
        </div>
      </div>
    </div>
  );
}

export default NotFound;
