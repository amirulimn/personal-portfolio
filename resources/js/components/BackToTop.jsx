import { useState } from 'react';

import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useMotionValueEvent,
    useReducedMotion,
} from 'motion/react';

import { ArrowUp } from 'lucide-react';

export default function BackToTop() {

    const [isVisible, setIsVisible] = useState(false);

    const reduceMotion = useReducedMotion();

    const { scrollY, scrollYProgress } = useScroll();

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 30,
        restDelta: 0.001,
    });

    // Show button after scrolling 400px
    useMotionValueEvent(scrollY, 'change', (latest) => {
        setIsVisible(latest > 400);
    });

    // Scroll back to the top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'instant' : 'smooth',
        });
    };

    return (
        <AnimatePresence>

            {isVisible && (

                <motion.button
                    type="button"
                    aria-label="Back to top"
                    title="Back to top"

                    onClick={scrollToTop}

                    initial={{
                        opacity: 0,
                        scale: 0.8,
                        y: 20,
                    }}

                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}

                    exit={{
                        opacity: 0,
                        scale: 0.8,
                        y: 20,
                    }}

                    whileHover={{
                        scale: reduceMotion ? 1 : 1.1,
                    }}

                    whileTap={{
                        scale: reduceMotion ? 1 : 0.95,
                    }}

                    transition={{
                        duration: reduceMotion ? 0 : 0.25,
                    }}

                    className="
                        fixed
                        bottom-5 right-5
                        sm:bottom-8 sm:right-8
                        z-40
                        w-12 h-12
                        sm:w-14 sm:h-14
                        flex items-center justify-center
                        rounded-full
                        bg-surface
                        border border-line
                        shadow-lg
                        text-primary
                        hover:text-accent
                        cursor-pointer
                        transition-colors
                        focus-visible:outline-2
                        focus-visible:outline-accent
                    "
                >

                    {/* Circular Progress Indicator */}
                    <svg
                        viewBox="0 0 56 56"
                        aria-hidden="true"
                        className="
                            absolute inset-0
                            w-full h-full
                            -rotate-90
                            pointer-events-none
                        "
                    >

                        {/* Background Ring */}
                        <circle
                            cx="28"
                            cy="28"
                            r="25"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="text-muted opacity-20"
                        />

                        {/* Animated Progress Ring */}
                        <motion.circle
                            cx="28"
                            cy="28"
                            r="25"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            className="text-accent"

                            style={{
                                pathLength: reduceMotion
                                    ? scrollYProgress
                                    : smoothProgress,
                            }}
                        />

                    </svg>

                    {/* Arrow Icon */}
                    <ArrowUp
                        size={21}
                        strokeWidth={2}
                    />

                </motion.button>

            )}

        </AnimatePresence>
    );
}