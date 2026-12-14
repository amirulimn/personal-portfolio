import {
    motion,
    useScroll,
    useSpring,
    useReducedMotion,
} from 'motion/react';

export default function ScrollProgress() {

    const { scrollYProgress } = useScroll();

    const reduceMotion = useReducedMotion();

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 150,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden="true"
            style={{
                scaleX: reduceMotion
                    ? scrollYProgress
                    : smoothProgress,
            }}
            className="fixed top-0 left-0 right-0
                       h-[3px] z-[60]
                       origin-left
                       bg-linear-to-r
                       from-indigo-500
                       via-violet-500
                       to-purple-500
                       pointer-events-none"
        />
    );
}