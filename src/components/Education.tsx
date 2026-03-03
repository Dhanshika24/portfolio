import { motion } from "framer-motion";
const Education = () => {
    return (
        <motion.section
            id="education"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#061225] text-white py-24 px-6"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="flex items-center mb-20">
                    <span className="text-indigo-400 mr-4 text-lg font-mono">
                        04.
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mr-6">
                        Education
                    </h2>

                    <div className="flex-grow h-px bg-[#1f3b63]"></div>
                </div>

                {/* ================= COLLEGE ================= */}
                <div className="flex justify-between items-start mb-16">

                    {/* Left Side */}
                    <div className="flex items-start gap-6 max-w-3xl">

                        {/* Circle Icon */}
                        <div className="w-10 h-10 flex items-center justify-center 
                            rounded-full border border-[#1f3b63] 
                            text-indigo-400">
                            🎓
                        </div>

                        {/* Text Content */}
                        <div>
                            <h3 className="text-xl font-semibold">
                                Sri Ramakrishna Engineering College
                            </h3>

                            <p className="text-lg text-slate-300 mt-1">
                                B.Tech in Information Technology
                            </p>

                            <p className="text-slate-400 mt-3 leading-relaxed">
                                Focused on full stack web development, backend systems,
                                cloud computing and strong computer science fundamentals
                                including data structures, DBMS and operating systems.
                            </p>
                        </div>

                    </div>

                    {/* Date */}
                    <div className="text-slate-400 text-sm whitespace-nowrap">
                        2024 – 2028
                    </div>

                </div>

                {/* ================= SCHOOL ================= */}
                <div className="flex justify-between items-start">

                    {/* Left Side */}
                    <div className="flex items-start gap-6 max-w-3xl">

                        {/* Circle Icon */}
                        <div className="w-10 h-10 flex items-center justify-center 
                            rounded-full border border-[#1f3b63] 
                            text-indigo-400">
                            🎓
                        </div>

                        {/* Text Content */}
                        <div>
                            <h3 className="text-xl font-semibold">
                                Holy Innocents School and Junior College
                            </h3>

                            <p className="text-lg text-slate-300 mt-1">
                                Computer Science & Mathematics
                            </p>

                            <p className="text-slate-400 mt-3 leading-relaxed">
                                Built a strong foundation in mathematics and computer science,
                                strengthening logical thinking, analytical reasoning and
                                programming fundamentals.
                            </p>
                        </div>

                    </div>

                    {/* Date */}
                    <div className="text-slate-400 text-sm whitespace-nowrap">
                        2021 – 2023
                    </div>

                </div>

            </div>
        </motion.section>
    );
};

export default Education;