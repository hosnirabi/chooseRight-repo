import React from "react";
import style from "./login.module.css";
import Header from "../components/Header/Header";
import LoginForm from "../components/LoginForm/LoginForm";
import Footer from "../components/Footer/Footer";

export default function page() {
  return (
    <div
      className={`flex flex-col items-center justify-start ${style.mainDiv}`}
    >
      <Header />
      <span
        className={`flex items-center justify-center w-[100vw] h-[10vh] ${style.titleSpan}`}
      >
        התחברות
      </span>
      <LoginForm />
      <span className="flex items-center justify-center w-[100vw] h-[10vh]"></span>
      <Footer />
    </div>
  );
}
