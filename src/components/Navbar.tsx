const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-80 backdrop-blur-md text-white z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="font-bold text-xl">Dhanshika</h1>

                <div className="space-x-6 hidden md:block">
                    <a href="#about" className="hover:text-gray-400 transition">
                        About
                    </a>
                    <a href="#skills" className="hover:text-gray-400 transition">
                        Skills
                    </a>
                    <a href="#projects" className="hover:text-gray-400 transition">
                        Projects
                    </a>
                    <a href="#contact" className="hover:text-gray-400 transition">
                        Contact
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;