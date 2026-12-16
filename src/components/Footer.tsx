import { Link } from "react-router";
import styles from "./Footer.module.scss";
import mascot from "../assets/logos/mascot.svg";
import { socials } from "../data/site";

const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <img src={mascot} alt="" />
          <span>Derek's Dough</span>
        </Link>

        <nav className={styles.links} aria-label="Footer">
          <Link to="/recipes">Recipes</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          {socials.map((social) => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer">
              {social.name}
            </a>
          ))}
        </nav>

        <p className={styles.note}>Baked in a home oven. © {year}</p>
      </div>
    </footer>
  );
}

export default Footer;
