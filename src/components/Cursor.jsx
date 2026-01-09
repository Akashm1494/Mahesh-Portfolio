import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Cursor = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Spring configuration for smoother "magnetic" feel
    // Lower stiffness = softer pull, Higher damping = less oscillation
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX - 16); // Center the larger circle (32px width)
            cursorY.set(e.clientY - 16);
        };

        window.addEventListener('mousemove', moveCursor);
        return () => {
            window.removeEventListener('mousemove', moveCursor);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Main following cursor circle */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border border-sky-600 dark:border-sky-400 rounded-full pointer-events-none z-[9999] hidden md:block bg-sky-500/10 backdrop-blur-sm"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                }}
            />

            {/* Small central dot for precise clicking */}
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-sky-600 dark:bg-sky-400 rounded-full pointer-events-none z-[9999] hidden md:block"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: 14, // Center offset
                    translateY: 14
                }}
            />
        </>
    );
};

export default Cursor;
