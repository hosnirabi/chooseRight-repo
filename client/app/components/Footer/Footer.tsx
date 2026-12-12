"use client";
import React from 'react'
import style from "./Footer.module.css"
import Link from 'next/link'

export default function Footer() {
  return (
    <div className={`flex flex-row items-center justify-evenly ${style.mainDiv}`}>
        <Link href="">
        <h2>
          מגע
        </h2>
        </Link>
        <p>CHOOSE RIGHT ©</p>
    </div>
  )
}
