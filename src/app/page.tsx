import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Story from "@/components/Story";
import Stack from "@/components/Stack";
import AskAI from "@/components/AskAI";
import Credentials from "@/components/Credentials";
import Connect from "@/components/Connect";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Experience />
        <Story />
        <Work />
        <Stack />
        <AskAI />
        <Credentials />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
