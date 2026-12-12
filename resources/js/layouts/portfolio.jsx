import Navbar from '../components/Navbar';
import Hero from '../sections/hero';
import About from '../sections/about';

export default function Portfolio() {
    return (
        <div className="min-h-dvh">

            <Navbar />

            <main>
                <Hero />
                <About />
            </main>

        </div>
    );
}