import React from "react";
import FAQSection from "@/component/Faqs";
import JoinCommunity from "@/component/JoinCommunity";
import Footer from "@/component/Footer";
import Thunder from "@/component/Thunder";
import Navbar from "@/component/Navbar";
import TwoX from "@/component/TwoX";
import Hero from "@/component/Hero";
import Trophy from "@/component/Trophy";

const page = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <TwoX/>
      <Thunder />
      <Trophy/>
      <FAQSection />
      <JoinCommunity />
      <Footer />
    </div>
  );
};

export default page;
