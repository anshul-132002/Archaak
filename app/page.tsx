import AboutPage from "./about/page";
import Eyes from "./components/Eyes";
import Feature from "./components/Feature";
import LandingPage from "./components/LandingPage";
import Marquee from "./components/Marquee";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black font-sans dark:bg-black  text-white">
      <LandingPage />
      <Marquee />
      <AboutPage/>
      <Eyes/>
      <Feature/>
    </div>
  );
}
