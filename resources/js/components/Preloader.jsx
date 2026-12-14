import { useEffect, useState } from 'react';

import {
    motion,
    AnimatePresence,
    useReducedMotion,
} from 'motion/react';

export default function Preloader() {

    const [isLoading, setIsLoading] = useState(true);

    const reduceMotion = useReducedMotion();

    useEffect(() => {

        const timer = setTimeout(() => {
            setIsLoading(false);
        }, reduceMotion ? 0 : 1200);

        return () => clearTimeout(timer);

    }, [reduceMotion]);

    return (
        <AnimatePresence>

            {isLoading && !reduceMotion && (

                <motion.div
                    aria-hidden="true"
                    initial={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{
                        duration: 0.7,
                        ease: [0.76, 0, 0.24, 1],
                    }}
                    className="
                        fixed inset-0 z-[200]
                        flex flex-col
                        items-center justify-center
                        bg-page
                    "
                >

                    {/* Brand Logo */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 15,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.5,
                        }}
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
                        transition={{
                            delay: 0.2,
                            duration: 0.4,
                        }}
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
                                duration: 1,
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