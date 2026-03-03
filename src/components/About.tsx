import { motion } from "framer-motion";
const About = () => {
    return (
        <motion.section
            id="about"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0a192f] text-white py-24 px-6"
        >

            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="flex items-center mb-16">
                    <span className="text-indigo-400 mr-4 text-lg font-mono">
                        01.
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mr-6">
                        About Me
                    </h2>

                    <div className="flex-grow h-px bg-[#1f3b63]"></div>
                </div>

                {/* About Content */}
                <div className="max-w-4xl text-slate-300 leading-relaxed space-y-6">

                    <p>
                        Hello! My name is Dhanshika and I enjoy building scalable web
                        applications using the MERN stack. My interest in software
                        development grew as I explored how backend systems,
                        databases, and frontend interfaces work together to
                        create complete and seamless user experiences.
                    </p>

                    <p>
                        I focus on developing clean, maintainable, and performance-driven
                        applications with strong backend optimization and structured architecture.
                        I enjoy solving complex problems and continuously improving code efficiency
                        through consistent practice and real-world projects.
                    </p>

                    <p className="pt-4">
                        Here are a few technologies I've been working with recently:
                    </p>

                    {/* Tech List */}
                    <div className="grid grid-cols-2 gap-4 text-slate-400 mt-4">

                        <ul className="space-y-2">
                            <li>▹ Python</li>
                            <li>▹ JavaScript (ES6+)</li>
                            <li>▹ React.js</li>
                            <li>▹ Node.js</li>
                        </ul>

                        <ul className="space-y-2">
                            <li>▹ Express.js</li>
                            <li>▹ MongoDB / MySQL</li>
                            <li>▹ Git & GitHub</li>
                            <li>▹ Data Structures</li>
                        </ul>

                    </div>

                </div>

            </div>
        </motion.section>
    );
};

export default About;