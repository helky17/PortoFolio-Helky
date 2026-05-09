/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-brand/20 selection:text-brand selection:font-bold">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
      
      {/* Global Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-50 opacity-40">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-brand/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-white/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
