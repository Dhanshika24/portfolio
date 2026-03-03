import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";

const Footer = () => {
    return (
        <footer className="bg-[#061225] text-white py-24 px-6">
            <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-slate-400">

                {/* Left Side */}
                <p>
                    © {new Date().getFullYear()} Dhanshika R. All rights reserved.
                </p>

                {/* Right Side Icons */}
                <div className="flex items-center gap-5 text-lg">

                    <a
                        href="https://github.com/Dhanshika24"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cyan-400 transition duration-300"
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://linkedin.com/in/dhanshika-r"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-cyan-400 transition duration-300"
                    >
                        <FaLinkedinIn />
                    </a>

                    <a
                        href="mailto:dhanshika.2405011@srec.ac.in"
                        className="hover:text-cyan-400 transition duration-300"
                    >
                        <FiMail />
                    </a>

                </div>

            </div>
        </footer>
    );
};

export default Footer;