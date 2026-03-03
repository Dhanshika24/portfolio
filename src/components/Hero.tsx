import profileImg from "../assets/profile.jpg";
import { FiArrowDown } from "react-icons/fi";

const Hero = () => {
    return (
        <section className="min-h-screen bg-[#061225] text-white flex flex-col justify-center px-8">

            <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT SIDE */}
                <div>
                    <p className="text-white tracking-widest text-sm mb-4">
                        HELLO, I'M
                    </p>

                    <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                        Dhanshika
                    </h1>

                    <h2 className="text-xl md:text-2xl text-slate-300 mb-6">
                        Full Stack Developer | Software Enthusiast
                    </h2>

                    <p className="text-slate-400 max-w-lg mb-10">
                        I design and develop scalable web applications with modern technologies,
                        focusing on performance, clean architecture, and long-term maintainability.
                    </p>

                    <div className="flex gap-6">
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-indigo-500 text-white font-medium rounded-full shadow-lg hover:bg-indigo-600 transition duration-300"
                        >
                            View Resume
                        </a>

                        <a
                            href="#projects"
                            className="px-8 py-3 border border-slate-500 text-white font-medium rounded-full hover:bg-slate-800 transition duration-300"
                        >
                            View Work
                        </a>
                    </div>
                </div>

                {/* RIGHT SIDE IMAGE */}
                <div className="flex justify-center">
                    <img
                        src={profileImg}
                        alt="Profile"
                        className="w-72 h-72 object-cover rounded-full border-4 border-[#0d2a52] shadow-2xl"
                    />
                </div>

            </div>

            {/* DOWN ARROW */}
            <div className="mt-20 flex justify-center">
                <a
                    href="#about"
                    className="text-slate-400 hover:text-cyan-400 transition duration-300 animate-bounce"
                >
                    <FiArrowDown size={28} />
                </a>
            </div>

        </section>
    );
};

export default Hero;