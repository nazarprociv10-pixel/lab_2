import { useState, useEffect } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Languages from "./components/Languages";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";

export default function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    function getTheme() {
      const hour = new Date().getHours();

      return hour >= 7 && hour < 21
        ? "light"
        : "dark";
    }

    let currentTheme = getTheme();
    setTheme(currentTheme);

    const timer = setInterval(() => {
      const newTheme = getTheme();

      if (newTheme !== currentTheme) {
        currentTheme = newTheme;
        setTheme(newTheme);
      }
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  return (
    <div
      className={`${theme} min-h-screen bg-[#050807]
        py-10 px-4 text-gray-300`}
    >
      <div className="max-w-[1000px] mx-auto bg-[#090f0c]
        rounded-2xl overflow-hidden border border-[#273831]
        shadow-2xl">

        <Header theme={theme} toggleTheme={toggleTheme} />

        <main className="grid grid-cols-1 min-[701px]:grid-cols-2
          gap-5 p-4 md:p-8">

          <About />
          <Education />
          <Skills />
          <Experience />
          <Languages />
          <Reviews />

        </main>

        <Footer />
        <ContactForm />

      </div>
    </div>
  );
}