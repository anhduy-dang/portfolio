import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Quiz from "@/components/Quiz";
import Jobs from "@/components/Jobs";
import Contact from "@/components/Contact";
import profile from "@/data/profile.json";
import jobsData from "@/data/jobs.json";
import { getLogoSrc } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Navbar logoSrc={getLogoSrc()} name={profile.name} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Quiz />
        <Jobs data={jobsData} email={profile.contact.email} />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name}. Mọi quyền được bảo lưu.
        </div>
      </footer>
    </>
  );
}
