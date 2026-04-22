import styles from "./Navbar.module.css";
import { useState } from "react";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";
import { Link, useLocation } from "react-router-dom";
interface ObjectInterface {
  path: string;
  content: string;
}
interface navInterFace {
  links: Array<ObjectInterface>;
  btn: string;
}
const Navbar = ({ links, btn }: navInterFace) => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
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
              <li
                key={index}
                className={location.pathname === link.path ? styles.active : ""}
              >
                <Link className={styles.linkAncor} to={link.path}>
                  {link.content}
                </Link>
              </li>
            ))}
            <button className={styles.btn}>{btn}</button>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
