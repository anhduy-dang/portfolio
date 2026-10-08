import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Quiz from "@/components/Quiz";
import Experience from "@/components/Experience";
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
        <Quiz />
        <Experience />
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
