"use client";
import React from "react";
import style from "./Header.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGripLines } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  return (
    <div>
      <div
        className={`flex flex-row items-center justify-between ${style.mainDiv}`}
      >
        <h1 dir="ltr">CHOOSE RIGHT</h1>
        <div
          className={`flex flex-row items-center justify-center ${style.smallBox}`}
        >
          <FontAwesomeIcon icon={faGripLines} />
        </div>
      </div>
    </div>
  );
}
