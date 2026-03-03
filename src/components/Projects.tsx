import jobPortalImg from "../assets/jobportal.png";
import whatsappImg from "../assets/whatsapp.png";
import researchImg from "../assets/research.png";

import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";

const Projects = () => {
    return (
        <motion.section
            id="projects"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#0a192f] text-white py-24 px-6"
        >
            <div className="max-w-6xl mx-auto">

                {/* Section Heading */}
                <div className="flex items-center mb-20">
                    <span className="text-indigo-400 mr-4 text-lg font-mono">
                        03.
                    </span>

                    <h2 className="text-3xl md:text-4xl font-bold mr-6">
                        Some Things I've Built
                    </h2>

                    <div className="flex-grow h-px bg-[#1f3b63]"></div>
                </div>

                {/* ================= PROJECT 1 ================= */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-28">

                    {/* IMAGE */}
                    <div className="group relative rounded-lg overflow-hidden">
                        <img
                            src={jobPortalImg}
                            alt="Job Portal"
                            className="w-full rounded-lg transform group-hover:scale-105 transition duration-500"
                        />

                        {/* BLACK → BLUE OVERLAY */}
                        <div className="absolute inset-0 bg-black/70 group-hover:bg-blue-600/40 transition duration-500 rounded-lg"></div>
                    </div>

                    {/* CONTENT */}
                    <div>
                        <p className="text-indigo-400 text-sm mb-2">
                            Featured Project
                        </p>

                        <h3 className="text-3xl font-bold mb-6">
                            Job Portal Application
                        </h3>

                        <div className="bg-[#112240] p-6 rounded-lg mb-6 shadow-lg">
                            <p className="text-slate-300 leading-relaxed">
                                Designed and developed a full stack job portal using React,
                                Node.js, Express.js and MongoDB. Implemented job tracking
                                and real-time status updates, increasing user interaction
                                by 40%. Optimized backend to handle 1000+ concurrent
                                requests with 99.9% uptime.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 text-slate-400 mb-6">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>Express.js</span>
                            <span>MongoDB</span>
                        </div>

                        <div className="flex gap-6 text-slate-400 text-xl">
                            <a
                                href="https://github.com/Dhanshika24"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-indigo-400 transition"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="#"
                                className="hover:text-indigo-400 transition"
                            >
                                <FiExternalLink />
                            </a>
                        </div>
                    </div>
                </div>

                {/* ================= PROJECT 2 ================= */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-28">

                    {/* CONTENT FIRST */}
                    <div className="order-2 md:order-1">
                        <p className="text-indigo-400 text-sm mb-2">
                            Featured Project
                        </p>

                        <h3 className="text-3xl font-bold mb-6">
                            WhatsApp Clone
                        </h3>

                        <div className="bg-[#112240] p-6 rounded-lg mb-6 shadow-lg">
                            <p className="text-slate-300 leading-relaxed">
                                Built a real-time chat application using MERN stack
                                integrated with Firebase for live synchronization.
                                Reduced backend latency by 30% and improved
                                user engagement by 40%.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 text-slate-400 mb-6">
                            <span>React.js</span>
                            <span>Node.js</span>
                            <span>MongoDB</span>
                            <span>Firebase</span>
                        </div>

                        <div className="flex gap-6 text-slate-400 text-xl">
                            <a
                                href="https://github.com/Dhanshika24"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-indigo-400 transition"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="#"
                                className="hover:text-indigo-400 transition"
                            >
                                <FiExternalLink />
                            </a>
                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="order-1 md:order-2 group relative rounded-lg overflow-hidden">
                        <img
                            src={whatsappImg}
                            alt="WhatsApp Clone"
                            className="w-full rounded-lg transform group-hover:scale-105 transition duration-500"
                        />

                        <div className="absolute inset-0 bg-black/70 group-hover:bg-blue-600/40 transition duration-500 rounded-lg"></div>
                    </div>
                </div>

                {/* ================= PROJECT 3 ================= */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* IMAGE */}
                    <div className="group relative rounded-lg overflow-hidden">
                        <img
                            src={researchImg}
                            alt="Research Project"
                            className="w-full rounded-lg transform group-hover:scale-105 transition duration-500"
                        />

                        <div className="absolute inset-0 bg-black/70 group-hover:bg-blue-600/40 transition duration-500 rounded-lg"></div>
                    </div>

                    {/* CONTENT */}
                    <div>
                        <p className="text-indigo-400 text-sm mb-2">
                            Research Project | July 2025 – Present
                        </p>

                        <h3 className="text-3xl font-bold mb-6">
                            Database Access to File Systems: Storage & I/O Analysis
                        </h3>

                        <div className="bg-[#112240] p-6 rounded-lg mb-6 shadow-lg">
                            <p className="text-slate-300 leading-relaxed">
                                Analyzing how DBMS interact with file systems for data
                                storage and access. Studying storage structures and disk
                                I/O operations while evaluating file organization impact
                                on database performance.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-3 text-slate-400 mb-6">
                            <span>DBMS</span>
                            <span>File Systems</span>
                            <span>Storage</span>
                            <span>Disk I/O</span>
                        </div>

                        <div className="flex gap-6 text-slate-400 text-xl">
                            <a
                                href="https://github.com/Dhanshika24"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-indigo-400 transition"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="#"
                                className="hover:text-indigo-400 transition"
                            >
                                <FiExternalLink />
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </motion.section>
    );
};

export default Projects;