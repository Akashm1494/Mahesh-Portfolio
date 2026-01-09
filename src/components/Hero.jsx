import { motion } from 'framer-motion';
import profileImg from '../assets/Images/mahesh-profile.png';
import resumePdf from '../assets/AkashMore_Resume_2025.pdf';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.querySelector(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#0B0F19] dark:to-gray-900 px-4 sm:px-6 lg:px-8 pt-28 pb-12 md:py-0">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 lg:gap-16 w-full">

                {/* Left Side - Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="md:w-1/2 flex justify-center md:justify-center order-1 md:order-1 mb-8 md:mb-0"
                >
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                        <div className="absolute inset-0 bg-sky-600 dark:bg-sky-400 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                        <img
                            src={profileImg}
                            alt="Mahesh Bagul"
                            className="relative w-full h-full object-cover object-top rounded-full border-4 border-white dark:border-gray-800 shadow-2xl"
                        />
                    </div>
                </motion.div>

                {/* Right Side - Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="md:w-1/2 text-center md:text-left order-2 md:order-2 flex flex-col items-center md:items-start"
                >
                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-sky-600 dark:text-sky-400 font-medium mb-4 text-lg sm:text-xl"
                    >
                        Hi, I'm
                    </motion.p>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4 leading-tight tracking-tight"
                    >
                        Mahesh Bagul
                    </motion.h1>

                    {/* Title */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6"
                    >
                        Senior DevOps Engineer <br className="hidden md:block" />
                        <span className="text-sky-600 dark:text-sky-400 block md:inline mt-2 md:mt-0">AWS | Kubernetes | CI/CD</span>
                    </motion.h2>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed"
                    >
                        Building scalable, secure & automated cloud infrastructure to help businesses ship faster and more reliably.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center md:justify-start items-center"
                    >
                        <a
                            href={resumePdf}
                            download="AkashMore_Resume_2025.pdf"
                            className="w-full sm:w-auto px-8 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center"
                        >
                            Download Resume
                        </a>
                        <button
                            onClick={() => scrollToSection('#contact')}
                            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold rounded-lg hover:bg-sky-600 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
                        >
                            Contact Me
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator - Absolute positioned now or kept at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex items-start justify-center p-2"
                >
                    <motion.div className="w-1.5 h-1.5 bg-sky-600 dark:bg-sky-400 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;




// import { motion } from 'framer-motion';

// const Hero = () => {
//     const scrollToSection = (sectionId) => {
//         const element = document.querySelector(sectionId);
//         if (element) {
//             element.scrollIntoView({ behavior: 'smooth' });
//         }
//     };

//     return (
//         <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#0B0F19] dark:to-gray-900 px-4">
//             <div className="max-w-4xl mx-auto text-center">
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.8, delay: 0.2 }}
//                 >
//                     {/* Greeting */}
//                     <motion.p
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.3 }}
//                         className="text-sky-600 dark:text-sky-400 font-medium mb-4"
//                     >
//                         Hi, I'm
//                     </motion.p>

//                     {/* Name */}
//                     <motion.h1
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.4 }}
//                         className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4"
//                     >
//                         Mahesh Bagul
//                     </motion.h1>

//                     {/* Title */}
//                     <motion.h2
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.5 }}
//                         className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-6"
//                     >
//                         Senior DevOps Engineer | AWS | Kubernetes | CI/CD
//                     </motion.h2>

//                     {/* Tagline */}
//                     <motion.p
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 0.6 }}
//                         className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto"
//                     >
//                         Building scalable, secure & automated cloud infrastructure.
//                     </motion.p>

//                     {/* CTA Buttons */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ delay: 0.7 }}
//                         className="flex flex-col sm:flex-row gap-4 justify-center items-center"
//                     >
//                         <a
//                             href="#"
//                             download
//                             className="px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
//                         >
//                             Download Resume
//                         </a>
//                         <button
//                             onClick={() => scrollToSection('#contact')}
//                             className="px-8 py-3 bg-transparent border-2 border-sky-600 text-sky-600 dark:text-sky-400 dark:border-sky-400 font-semibold rounded-lg hover:bg-sky-600 hover:text-white dark:hover:bg-sky-400 dark:hover:text-gray-900 transition-all duration-300 transform hover:scale-105"
//                         >
//                             Contact Me
//                         </button>
//                     </motion.div>

//                     {/* Scroll Indicator */}
//                     <motion.div
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: 1, duration: 1 }}
//                         className="mt-16"
//                     >
//                         <motion.div
//                             animate={{ y: [0, 10, 0] }}
//                             transition={{ repeat: Infinity, duration: 1.5 }}
//                             className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full mx-auto flex items-start justify-center p-2"
//                         >
//                             <motion.div className="w-1.5 h-1.5 bg-sky-600 dark:bg-sky-400 rounded-full" />
//                         </motion.div>
//                     </motion.div>
//                 </motion.div>
//             </div>
//         </section>
//     );
// };

// export default Hero;
