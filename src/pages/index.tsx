import Head from "next/head";
import { Author } from "@/components/Primer/Author";
import { Footer } from "@/components/Primer/Footer";
import { Hero } from "@/components/Primer/Hero";
import { NavBar } from "@/components/Primer/NavBar";
import { Pricing } from "@/components/Primer/Pricing";
import { Faqs } from "@/components/Primer/Faqs";
import { Application } from "@/components/Primer/Application";
import { Testimonial } from "@/components/Primer/Testimonial";
import avatarImage1 from "@/images/avatars/avatar-1.png";
import avatarImage2 from "@/images/avatars/avatar-2.png";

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
      {/* <Hero />
      <NavBar />
      <Testimonial
        id="testimonial-from-tommy-stroman"
        author={{
          name: "Tommy Stroman",
          role: "Front-end developer",
          image: avatarImage1,
        }}
      >
        <p>
          “I did not know a thing about icon design until I read this book. Now
          I can create any icon I need in no time. Great resource!”
        </p>
      </Testimonial> */}
      <Application />
      <Testimonial
        id="testimonial-from-gerardo-stark"
        author={{
          name: "Gerardo Stark",
          role: "Creator of Pandemicons",
          image: avatarImage2,
        }}
      >
        <p>
          “I have tried to create my own icons in the past but quickly got
          frustrated and gave up. Now I sell my own custom icon sets online.”
        </p>
      </Testimonial>
      <Faqs />
      <Pricing />
      <Author />
      <Footer />
    </>
  );
}
