import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import devops from '../assets/Images/devops-image.jpg';

const About = () => {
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
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="about" className="py-16 bg-white dark:bg-gray-900" ref={ref}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                >
                    {/* Section Title */}
                    <div className="text-center mb-10">
                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4"
                        >
                            About Me
                        </motion.h2>
                        <motion.div
                            variants={itemVariants}
                            className="w-20 h-1 bg-sky-600 dark:bg-sky-400 mx-auto"
                        />
                    </div>

                    {/* Content Block with Float Layout */}
                    <div className="relative clearfix">
                        {/* Image - Floated Left on Desktop */}
                        <motion.div
                            variants={itemVariants}
                            className="md:float-left md:mr-10 md:mb-4 flex justify-center md:block mb-8 md:w-auto"
                        >
                            {/* Adjusted container for natural image aspect ratio */}
                            <div className="relative w-72 md:w-96">
                                <img
                                    src={devops}
                                    alt="DevOps Automation"
                                    className="w-full h-auto rounded-2xl shadow-2xl border-4 border-gray-100 dark:border-gray-800"
                                />

                                {/* Experience Badge */}
                                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 animate-bounce-slow">
                                    <p className="text-3xl font-bold text-sky-600 dark:text-sky-400 text-center">4+</p>
                                    <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">Years Exp.</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Text Content - Flows around floating image */}
                        <motion.div variants={itemVariants} className="text-gray-700 dark:text-gray-300 leading-relaxed text-base sm:text-lg text-center md:text-left">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                                DevOps Engineer & Cloud Architect
                            </h3>

                            <p className="mb-6">
                                I am a skilled DevOps Engineer with <strong>4+ years of experience</strong> in automating processes and managing cloud infrastructure. I specialize in designing, implementing, and optimizing scalable, secure, and efficient cloud solutions that accelerate software delivery.
                            </p>
                            <p className="mb-6">
                                By leveraging industry-leading tools such as <strong>AWS, Git, Jenkins, Docker, Kubernetes, Ansible, Terraform, Prometheus, and Grafana</strong>, I help organizations streamline their CI/CD pipelines and ensure seamless deployments. My focus is on improving efficiency through automation, strengthening security, and enabling teams to deliver high-quality solutions faster.
                            </p>
                            <p className="mb-6">
                                I am passionate about solving complex challenges using cloud technologies and DevOps best practices, making software delivery more reliable, secure, and efficient. I am currently available for immediate joining and actively seeking opportunities to apply my expertise and contribute to organizational success.
                            </p>

                            {/* Certification Highlight - Inline in flow or separate block */}
                            <div className="inline-flex items-center px-4 py-2 bg-sky-50 dark:bg-sky-900/30 border border-sky-100 dark:border-sky-800 rounded-lg">
                                <span className="text-xl mr-3">🏆</span>
                                <div>
                                    <p className="text-sm font-semibold text-sky-800 dark:text-sky-300">
                                        AWS Certified Solutions Architect – Associate
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
