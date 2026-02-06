"use client";
import styles from "./index.module.scss";
export default function HamburgerMenuContainer({ hamburgerMenuIcon }) {
  const onClick = () => {
    console.log("onClick");
    //TODO: open modal with navigation links
  };
  return (
    <button onClick={onClick} className={styles["hamburger-menu-container"]}>
      {hamburgerMenuIcon}
    </button>
  );
}
