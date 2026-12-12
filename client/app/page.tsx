import style from "./home.module.css";
import Header from "./components/Header/Header";
import Link from "next/link";
import Footer from "./components/Footer/Footer";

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
          <div
            className={`flex flex-row items-center justify-center ${style.rightButton}`}
          >
            <Link href="/register">
              <h1>הצטרפות באמצעות קוד</h1>
            </Link>
          </div>

          <div
            className={`flex flex-row items-center justify-center ${style.leftButton}`}
          >
            <Link href="/register">
              <h1>צור חידון</h1>
            </Link>
          </div>

          <img src="/images/1.webp" alt="" />
        </div>

        <span className={`flex flex-col items-center justify-center w-[100vw] h-[10vh] text-[24px] md:text-[34px] lg:text-[38px]`}>
          איך זה עובד
        </span>

        <div
          className={`flex flex-col items-center justify-start md:flex-row md:items-start md:justify-between ${style.howItWorkContainer}`}
        >
          <div
            className={`flex flex-col items-center justify-evenly ${style.rightSide}`}
          >
            <h1>
              סטודנטים
            </h1>
            <p>
              צור חשבון כתלמיד
            </p>
            <p>
              הזן את הקוד או בחר חידון
            </p>
            <p>
              לשחק!
            </p>
          </div>

          <div
            className={`flex flex-col items-center justify-evenly ${style.leftSide}`}
          >
            <h1>
              מורים
            </h1>
            <p>
              צור חשבון כמורה
            </p>
            <p>
              צור את החידון
            </p>
            <p>
              שתף את הקוד
            </p>
          </div>

          <img src="/images/1.webp" alt="" />
        </div>

        <div className={`flex flex-col items-center justify-evenly ${style.newestQuizzesContainer}`}>

        </div>
      </div>

      <Footer/>
    </div>
  );
}
