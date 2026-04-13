import type { ReactElement } from "react";
import styles from "./Header.module.css";
interface headerInterface {
  text: string;
  children: ReactElement;
}
const Header = (props: headerInterface) => {
  return (
    <header className={styles.containerHead}>
      <img className={styles.headImg} src="/header.png" alt="" />
      <div className={styles.headText}>
        <p className={styles.text}>{props.text}</p>
        {props.children}
      </div>
    </header>
  );
};

export default Header;
