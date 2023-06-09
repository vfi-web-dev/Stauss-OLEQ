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
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>
          V Financial Sourcing | Get the funding you need to grow your business
        </title>
        <meta
          name="description"
          content="Getting your business objectives funded is now easier than ever. We help you get the funding you need to grow your business."
        />
      </Head>
      <main className={"dark bg-background text-foreground min-h-screen"}>
        <TopBar />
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
    </>
  );
}
