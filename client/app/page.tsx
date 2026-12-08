import Image from "next/image";
import style from "./home.module.css"

export default function Home() {
  return (
    <div className={`flex flex-col items-center justify-start ${style.mainDev}`}>
      <h1>Choose Right</h1>
    </div>
  );
}
