import About from "@/components/About";
import ApplicationWrapper from "@/components/ApplicationForm/ApplicationWrapper";
import FAQs from "@/components/FAQs/FAQs";
import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import InfoSection from "@/components/InfoSection";
import KeyFeatures from "@/components/KeyFeatures/KeyFeatures";
import Ticker from "@/components/Ticker";
import TopBar from "@/components/TopBar";
import clsx from "clsx";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          Everything Starts as a Square - Get lost in the world of icon design
        </title>
        <meta
          name="description"
          content="A book and video course that teaches you how to design your own icons from scratch. "
        />
      </Head>
      <div className={clsx(["bg-neutral-50"])}>
        <TopBar />
        <main>
          <Hero />
          <Ticker />
          <ApplicationWrapper />
          <About />
          <KeyFeatures />
          <FAQs />
          <HowItWorks />
          <InfoSection />
          <Footer />
        </main>
      </div>
    </>
  );
}
