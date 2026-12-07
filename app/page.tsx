import Header from "@/components/Header"
import Footer from "@/components/Footer"
import Hero from "./hero"
import About from "./about"
import Education from "./education"
import TechStack from "./tech-stack"
import Project from "./project"
import Achievements from "./achievements"
import Contact from "./contact"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Education />
      <TechStack />
      <Project />
      <Achievements />
      <Contact />
      <Footer />
    </>
  )
}
