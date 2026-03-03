import { FiMail } from "react-icons/fi";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
    return (
        <motion.section
            id="contact"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0a192f] text-white py-32 px-6 text-center"
        >
            <div className="max-w-2xl mx-auto">

                {/* Section Label */}
                <p className="text-cyan-400 text-sm font-mono mb-4">
                    05. What’s Next?
                </p>

                {/* Main Heading */}
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Let’s Connect
                </h2>

                {/* Description */}
                <p className="text-slate-400 mb-12 leading-relaxed">
                    I'm currently looking for internship opportunities and exciting
                    projects where I can apply my full stack development skills.
                    Whether you have a question or just want to say hi,
                    I’ll try my best to get back to you!
                </p>

                {/* Buttons Row */}
                <div className="flex justify-center items-center gap-6">

                    {/* Say Hello Button */}
                    <a
                        href="mailto:dhanshika.2405011@srec.ac.in"
                        className="flex items-center gap-3 px-8 py-4 
                       bg-cyan-400 text-[#0a192f] 
                       font-semibold rounded-full 
                       shadow-lg shadow-cyan-500/30
                       hover:scale-105 transition duration-300"
                    >
                        <FiMail />
                        Say Hello
                    </a>

                    {/* LinkedIn Icon */}
                    <a
                        href="https://linkedin.com/in/dhanshika-r"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center 
                       rounded-full bg-[#112240] 
                       hover:bg-cyan-400 hover:text-[#0a192f] 
                       transition duration-300"
                    >
                        <FaLinkedinIn />
                    </a>

                    {/* GitHub Icon */}
                    <a
                        href="https://github.com/Dhanshika24"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center 
                       rounded-full bg-[#112240] 
                       hover:bg-cyan-400 hover:text-[#0a192f] 
                       transition duration-300"
                    >
                        <FaGithub />
                    </a>

                </div>

            </div>
        </motion.section>
    );
};

export default Contact;