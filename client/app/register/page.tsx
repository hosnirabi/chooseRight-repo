import React from "react";
import style from "./register.module.css";
import RegisterForm from "../components/RegisterForm/RegisterForm";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

export default function page() {
  return (
    <div
      className={`flex flex-col items-center justify-start ${style.mainDiv}`}
    >
      <Header />
      <span className={`flex items-center justify-center w-[100vw] h-[10vh] ${style.titleSpan}`}>
        הרשמה
      </span>
      <RegisterForm />
      <span className="flex items-center justify-center w-[100vw] h-[10vh]"></span>
      <Footer />
    </div>
  );
}
