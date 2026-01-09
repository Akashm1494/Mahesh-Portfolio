import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Contact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const contactInfo = [
        {
            id: 1,
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
            ),
            label: "Email",
            value: "akashmore436@gmail.com",
            link: "mailto:akashmore436@gmail.com"
        },
        {
            id: 2,
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
            label: "LinkedIn",
            value: "in/devops-mahesh-bagul",
            link: "https://www.linkedin.com/in/devops-mahesh-bagul/"
        },
        {
            id: 3,
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57a1.02 1.02 0 00-1.02.24l-2.2 2.2a15.045 15.045 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1A11.36 11.36 0 018.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1zM19 12h2a9 9 0 00-9-9v2c3.87 0 7 3.13 7 7z" />
                </svg>
            ),
            label: "Phone",
            value: "+91 7588483109",
            link: "tel:+917588483109"
        },
        {
            id: 4,
            icon: (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
            ),
            label: "Location",
            value: "Pune, Maharashtra, India",
            link: null
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="contact" className="py-20 bg-white dark:bg-gray-900" ref={ref}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Get In Touch
                    </h2>
                    <div className="w-20 h-1 bg-sky-600 dark:bg-sky-400 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        I'm always open to discussing DevOps opportunities, collaborations, or just connecting with fellow tech enthusiasts
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="grid md:grid-cols-2 gap-6"
                >
                    {contactInfo.map((contact) => (
                        <motion.div
                            key={contact.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05 }}
                            className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                        >
                            {contact.link ? (
                                <a
                                    href={contact.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start space-x-4 group"
                                >
                                    <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-lg text-sky-600 dark:text-sky-400 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                                        {contact.icon}
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">
                                            {contact.label}
                                        </h3>
                                        <p className="text-gray-900 dark:text-white font-medium break-words group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                            {contact.value}
                                        </p>
                                    </div>
                                </a>
                            ) : (
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-sky-100 dark:bg-sky-900/30 rounded-lg text-sky-600 dark:text-sky-400">
                                        {contact.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-1">
                                            {contact.label}
                                        </h3>
                                        <p className="text-gray-900 dark:text-white font-medium">
                                            {contact.value}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-center"
                >
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Looking for a DevOps Engineer who can deliver results?
                    </p>
                    <a
                        href="mailto:akashmire436@gmail.com"
                        className="inline-block px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                        Let's Talk
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
