import { motion } from "framer-motion";
const Skills = () => {
    return (
        <motion.section
            id="skills"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#061225] text-white py-24 px-6"
        >

            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="flex items-center mb-16">
                    <span className="text-indigo-400 mr-4 text-lg font-mono">
                        02.
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mr-6">
                        Skills
                    </h2>

                    <div className="flex-grow h-px bg-[#1f3b63]"></div>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Languages */}
                    <div className="bg-[#0d1f3a] p-8 rounded-lg border border-[#13294b] hover:border-indigo-400 transition duration-300">
                        <h3 className="text-xl font-semibold mb-6 text-white">
                            Programming Languages
                        </h3>
                        <div className="flex flex-wrap gap-3 text-slate-300">
                            <span>Python</span>
                            <span>Java</span>
                            <span>C</span>
                            <span>JavaScript</span>
                            <span>SQL</span>
                        </div>
                    </div>

                    {/* Frameworks */}
                    <div className="bg-[#0d1f3a] p-8 rounded-lg border border-[#13294b] hover:border-indigo-400 transition duration-300">
                        <h3 className="text-xl font-semibold mb-6 text-white">
                            Frameworks & Technologies
                        </h3>
                        <div className="flex flex-wrap gap-3 text-slate-300">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                            <span>MySQL</span>
                            <span>HTML5</span>
                            <span>CSS3</span>
                        </div>
                    </div>

                    {/* Tools */}
                    <div className="bg-[#0d1f3a] p-8 rounded-lg border border-[#13294b] hover:border-indigo-400 transition duration-300">
                        <h3 className="text-xl font-semibold mb-6 text-white">
                            Tools & Concepts
                        </h3>
                        <div className="flex flex-wrap gap-3 text-slate-300">
                            <span>Git</span>
                            <span>GitHub</span>
                            <span>VS Code</span>
                            <span>Data Structures</span>
                            <span>OOPS</span>
                            <span>DBMS</span>
                            <span>Operating Systems</span>
                        </div>
                    </div>

                </div>

            </div>
        </motion.section>
    );
};

export default Skills;