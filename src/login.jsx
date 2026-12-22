import { FirstTimePin, Footer_Pin } from "./pin";
import React from "react";

export default function Login() {
  return (
    <>
      <Footer_Pin />
      <FirstTimePin mode="login" />
    </>
  );
}