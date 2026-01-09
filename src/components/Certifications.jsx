import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { certificationsData } from '../data/certifications';

const Certifications = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="certifications" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Certifications
                    </h2>
                    <div className="w-20 h-1 bg-sky-600 dark:bg-sky-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">
                        Professional certifications validating cloud and DevOps expertise
                    </p>
                </motion.div>

                {/* Certifications Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                >
                    {certificationsData.map((cert) => (
                        <motion.div
                            key={cert.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            className="bg-gradient-to-br from-sky-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 border-2 border-sky-200 dark:border-sky-800"
                        >
                            {/* Logo */}
                            <div className="text-5xl mb-4 text-center">{cert.logo}</div>

                            {/* Content */}
                            <div className="text-center">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                                    {cert.title}
                                </h3>
                                <p className="text-sky-600 dark:text-sky-400 font-semibold mb-2">
                                    {cert.issuer}
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                                    Valid: {cert.validity}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-500">
                                    {cert.credentialId}
                                </p>
                            </div>

                            {/* Badge */}
                            <div className="mt-4 flex justify-center">
                                <span className="px-4 py-2 bg-sky-600 dark:bg-sky-700 text-white text-xs font-semibold rounded-full">
                                    AWS Certified
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-center"
                >
                    <p className="text-gray-600 dark:text-gray-400 italic">
                        Committed to continuous learning and professional development in cloud technologies
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
