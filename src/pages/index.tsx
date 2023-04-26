import About from "@/components/About";
import ApplicationForm from "@/components/ApplicationForm/ApplicationForm";
import ApplicationWrapper from "@/components/ApplicationForm/ApplicationWrapper";
import Hero from "@/components/Hero/Hero";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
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
        <Hero />
        <ApplicationWrapper />
        <About />
        <HowItWorks />
      </div>
    </>
  );
}
