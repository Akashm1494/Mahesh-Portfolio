import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Activity = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });


    return (
        <section id="activity" className="py-10 bg-gray-50 dark:bg-[#0B0F19]" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Learning Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className=" bg-gradient-to-r from-sky-500 to-blue-600 dark:from-sky-700 dark:to-blue-800 rounded-2xl p-8 text-white text-center shadow-xl"
                >
                    <h3 className="text-2xl font-bold mb-4">Growth Mindset</h3>
                    <p className="max-w-3xl mx-auto text-lg opacity-90 leading-relaxed">
                        Dedicated to continuous learning and professional development. Actively exploring emerging technologies,
                        best practices, and innovative solutions in the DevOps and cloud computing space.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Activity;
