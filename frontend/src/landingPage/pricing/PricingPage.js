import React from "react";
import Hero from "./Hero";
import Brojkerage from "./Brojkerage";
import OpenAccount from "../OpenAccount";
import Charges from "./Charges";

function PricingPage() {
  return (
    <>
    <Charges />
      <Hero />
      <OpenAccount />
      <Brojkerage />
    </>
  );
}

export default PricingPage;