'use client';

import { motion, useReducedMotion } from 'framer-motion';

const SectionBackdrop = ({ src, className = '', reverse = false }) => {
    const shouldReduceMotion = useReducedMotion();
    const direction = reverse ? -1 : 1;

    return (
        <motion.div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat opacity-55 ${className}`}
            style={{ backgroundImage: `url(${src})` }}
            animate={
                shouldReduceMotion
                    ? undefined
                    : {
                          x: [0, 10 * direction, 0],
                          y: [0, -8, 0],
                          scale: [1.02, 1.055, 1.02],
                      }
            }
            transition={{
                duration: 18,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        />
    );
};

export default SectionBackdrop;
