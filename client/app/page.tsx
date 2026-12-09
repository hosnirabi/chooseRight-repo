import style from "./home.module.css";
import Header from "./components/Header/Header";
import Link from "next/link";

export default function Home() {
  return (
    <div
      className={`flex flex-col items-center justify-start ${style.mainDiv}`}
    >
      <Header />
      {/* body */}
      <div
        className={`flex flex-col items-center justify-between ${style.promoContainer}`}
      >
        <div
          className={`flex flex-row items-center justify-between ${style.heroContainer}`}
        >
          <div className={` ${style.imageContainer}`}>
            <img src="/images/hero.webp" alt="" />
          </div>
        </div>

        <div
          className={`flex flex-row items-center justify-between ${style.buttonsContainer}`}
        >
          <div className={` ${style.leftButton}`}>
          </div>
          <div className={` ${style.rightButton}`}>
          </div>
        </div>
      </div>
    </div>
  );
}
