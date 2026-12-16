import styles from "./Contact.module.scss";
import usePageTitle from "../hooks/usePageTitle";
import { primarySocial, socials } from "../data/site";
import mascot from "../assets/logos/mascot.svg";

function Contact() {
  usePageTitle("Contact");

  return (
    <div className={`page ${styles.contact}`}>
      <img src={mascot} alt="" className={`tumble ${styles.mascot}`} />
      <h1>Say hi</h1>
      <p className="lede">
        Questions about a recipe, a loaf that came out flat, or something you
        baked from here: send it my way. A message on {primarySocial.name} is
        the fastest way to reach me.
      </p>

      <ul className={styles.links}>
        {socials.map((social) => (
          <li key={social.name}>
            <a href={social.url} target="_blank" rel="noreferrer">
              <span className={styles.name}>{social.name}</span>
              <span className={styles.handle}>{social.handle}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className={styles.aside}>
        I'm not selling bread right now, just sharing how I make it.
      </p>
    </div>
  );
}

export default Contact;
