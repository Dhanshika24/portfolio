import { useState, useEffect } from "react";

const Navbar = () => {
    const [active, setActive] = useState("");

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const handleScroll = () => {
            let current = "";

            sections.forEach((section) => {
                const sectionTop = section.offsetTop - 120;
                const sectionHeight = section.clientHeight;

                if (
                    window.scrollY >= sectionTop &&
                    window.scrollY < sectionTop + sectionHeight
                ) {
                    current = section.getAttribute("id") || "";
                }
            });

            setActive(current);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLink = (id: string, label: string) => (
        <a
            href={`#${id}`}
            className={`relative group transition duration-300 ${active === id
                    ? "text-cyan-400"
                    : "text-slate-300 hover:text-cyan-400"
                }`}
        >
            {label}
            <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-400 transition-all duration-300 ${active === id
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
            ></span>
        </a>
    );

    return (
        <nav
            className="fixed top-0 left-0 w-full z-50 
            bg-[#0a192f]/70 
            backdrop-blur-md 
            text-white px-6 py-4 
            border-b border-slate-800"
        >
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="font-bold text-xl">
                    Dhanshika
                </h1>

                <div className="space-x-6 hidden md:block">
                    {navLink("about", "About")}
                    {navLink("skills", "Skills")}
                    {navLink("projects", "Projects")}
                    {navLink("education", "Education")}
                    {navLink("contact", "Contact")}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;