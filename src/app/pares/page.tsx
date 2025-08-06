'use client'
import Image from "next/image";
import styles from "./page.module.css";
import Text from "../components/Text";
import Text2 from "../components/Text2";
import { useState } from "react";
import Par from "../components/par";
import Impar from "../components/impar";


export default function Pares() {
    const [a, setA] = useState(0)


  return (
    <>
  <h1> contador : {a}  </h1>
    {
       a % 2 == 0 ? <>
        <Par></Par>
    </> : <>
        <Impar></Impar>
    </>
}
        <button onClick={(e)  => {
            setA (a + 1)
                
            
            console.log(a)

        }}>somar</button>
    </>
  );
}

