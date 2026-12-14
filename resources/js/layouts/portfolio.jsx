import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import Preloader from '../components/Preloader';
import BackToTop from '../components/BackToTop';

import Hero from '../sections/hero';
import About from '../sections/about';
import Projects from '../sections/projects';
import Experience from '../sections/experience';
import Achievements from '../sections/achievements';
import Education from '../sections/education';
import Contact from '../sections/contact';


export default function Portfolio() {
    return (
        <div className="min-h-dvh">

            <Preloader />
            <ScrollProgress />
            <Navbar />

            <main>
                <Hero />
                <About />
                <Projects />
                <Experience />
                <Achievements />
                <Education />
                <Contact />
            </main>

            <Footer />
            <BackToTop />
        </div>
    );
}