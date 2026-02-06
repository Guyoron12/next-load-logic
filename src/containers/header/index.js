import styles from "./index.module.scss";
import useTranslate from "@/hooks/useTranslate";
import HamburgerMenuContainer from "./client/hamburger-menu-container";
import hamburgerMenuIcon from "@/assets/svgs/hamburger-menu.svg";
import Image from "next/image";
export default function Header() {
  const translate = useTranslate();
  return (
    <header className={styles["header"]}>
      <div className={styles["title-section"]}>
        <h1 className={styles["title"]}>{translate("header_title")}</h1>
        {/* TODO: add logo */}
      </div>
      <HamburgerMenuContainer
        hamburgerMenuIcon={
          <Image
            src={hamburgerMenuIcon}
            alt="hamburger menu"
            className={styles["hamburger-menu-icon"]}
            width={64}
            height={64}
          />
        }
      />
    </header>
  );
}
