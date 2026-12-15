
import { useEffect, useState } from 'react';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

export default function Preloader() {

    const reduceMotion = useReducedMotion();

    const [isLoading, setIsLoading] = useState(() => {

        // Skip preloader on mobile devices
        if (window.matchMedia('(max-width: 767px)').matches) {
            return false;
        }

        // Only show once per browser session
        try {
            return sessionStorage.getItem('portfolio-loaded') !== 'true';
        } catch {
            return false;
        }
    });

    useEffect(() => {

        if (!isLoading || reduceMotion) return;

        const timer = setTimeout(() => {

            setIsLoading(false);

            try {
                sessionStorage.setItem('portfolio-loaded', 'true');
            } catch {
                // Storage may be unavailable
            }

        }, 400);

        return () => clearTimeout(timer);

    }, [isLoading, reduceMotion]);

    return (
        <AnimatePresence>

            {isLoading && !reduceMotion && (

                <motion.div
                    aria-hidden="true"
                    initial={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{
                        duration: 0.3,
                        ease: [0.76, 0, 0.24, 1],
                    }}
                    className="
                        fixed inset-0 z-[200]
                        flex flex-col
                        items-center justify-center
                        bg-page pointer-events-none
                    "
                >

                    {/* Brand Logo */}
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="
                            text-5xl sm:text-7xl
                            font-bold tracking-tighter
                            text-primary
                        "
                    >
                        Meol<span className="text-accent">.</span>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        className="
                            mt-4
                            text-[10px] sm:text-xs
                            uppercase
                            tracking-[0.35em]
                            text-muted
                        "
                    >
                        Personal Portfolio
                    </motion.p>

                    {/* Progress Bar */}
                    <div className="
                        mt-8
                        w-32 sm:w-40
                        h-[3px]
                        bg-surface-alt
                        rounded-full
                        overflow-hidden
                    ">

                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                                duration: 0.4,
                                ease: 'easeInOut',
                            }}
                            className="
                                w-full h-full
                                bg-accent
                                origin-left
                                rounded-full
                            "
                        />

                    </div>

                </motion.div>

            )}

        </AnimatePresence>
    );
}
