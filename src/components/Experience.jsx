import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { experienceData } from '../data/experience';

const Experience = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [visibleItems, setVisibleItems] = useState(2);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 }
        }
    };

    const loadMore = () => {
        setVisibleItems(prev => Math.min(prev + 2, experienceData.length));
    };

    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-[#0B0F19]" ref={ref}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Experience
                    </h2>
                    <div className="w-20 h-1 bg-sky-600 dark:bg-sky-400 mx-auto" />
                </motion.div>

                {/* Timeline */}
                <motion.div
                    className="relative"
                >
                    {/* Timeline Line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700 transform -translate-x-1/2" />

                    {/* Experience Cards */}
                    <div className="space-y-8">
                        {experienceData.slice(0, visibleItems).map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                variants={itemVariants}
                                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    } items-start md:items-center gap-4 md:gap-8`}
                            >
                                {/* Timeline Dot */}
                                <div className={`hidden md:block absolute left-1/2 w-4 h-4 rounded-full border-4 transform -translate-x-1/2 z-10 
                                    ${exp.isPromoted
                                        ? 'bg-amber-500 border-amber-200 dark:border-amber-900 scale-125 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
                                        : 'bg-sky-600 dark:bg-sky-400 border-gray-50 dark:border-[#0B0F19]'
                                    }`}
                                />

                                {/* Spacer for alternating layout */}
                                <div className="hidden md:block md:w-1/2" />

                                {/* Experience Card */}
                                <div className="w-full md:w-1/2 md:px-0">
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        className={`rounded-xl shadow-lg p-6 hover:shadow-xl transition-all relative overflow-hidden group
                                            ${exp.isPromoted
                                                ? 'bg-amber-50/50 dark:bg-amber-900/10 border-2 border-amber-400 dark:border-amber-500'
                                                : 'bg-white dark:bg-gray-800'
                                            }`}
                                    >
                                        {/* Promotion Label */}
                                        {exp.isPromoted && (
                                            <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-sm">
                                                PROMOTED
                                            </div>
                                        )}

                                        {/* Company & Role */}
                                        <div className="mb-4">
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                                {exp.role}
                                            </h3>
                                            <p className={`font-semibold ${exp.isPromoted ? 'text-amber-600 dark:text-amber-400' : 'text-sky-600 dark:text-sky-400'}`}>
                                                {exp.company} {exp.location && `[${exp.location}]`}
                                            </p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                                {exp.duration}
                                            </p>
                                        </div>

                                        {/* Highlights */}
                                        <ul className="space-y-2 mb-4">
                                            {exp.highlights.map((highlight, idx) => (
                                                <li key={idx} className=" items-start space-x-2 text-gray-700 dark:text-gray-300">
                                                    <span className={` ${exp.isPromoted ? 'text-amber-500' : 'text-sky-600 dark:text-sky-400'}`}>•</span>
                                                    <span className="text-sm leading-relaxed">{highlight}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Tech Stack */}
                                        <div className="flex flex-wrap gap-2">
                                            {exp.techStack.map((tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className={`px-3 py-1 text-xs font-medium rounded-full border
                                                        ${exp.isPromoted
                                                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700'
                                                            : 'bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 border-sky-100 dark:border-sky-800'
                                                        }`}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* View More Button - Moved outside the timeline container */}
                {visibleItems < experienceData.length && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center mt-16 relative z-10"
                    >
                        <button
                            onClick={loadMore}
                            className="px-8 py-3 bg-white dark:bg-gray-800 border-2 border-sky-600 dark:border-sky-400 text-sky-600 dark:text-sky-400 font-bold rounded-full hover:bg-sky-600 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                            View More Experience
                        </button>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default Experience;
