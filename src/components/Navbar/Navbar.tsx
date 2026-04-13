import { useState } from "react";
import styles from "./Navbar.module.css";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";

interface navInterFace {
  links: Array<string>;
  btn: string;
}
const Navbar = ({ links, btn }: navInterFace) => {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <img className={styles.logoImg} src="/Logo.png" alt="" />
        </div>
        <div className={styles.links}>
          <HiOutlineBars3BottomRight
            className={styles.bars}
            onClick={() => setOpen(!open)}
          />

          <ul className={`${styles.ul} ${open ? styles.ulOpen : ""}`}>
            {links.map((link, index) => (
              <li key={index}>{link}</li>
            ))}
            <button className={styles.btn}>{btn}</button>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
