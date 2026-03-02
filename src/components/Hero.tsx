const Hero = () => {
    return (
        <section className="bg-black text-white min-h-screen flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
                Hi, I'm Dhanshika 👋
            </h1>

            <p className="text-gray-400 text-lg md:text-xl max-w-2xl">
                Full Stack Developer focused on building high-performance web applications
                with clean architecture and scalable systems.
            </p>

            <button className="mt-8 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:scale-105 transition">
                View My Work
            </button>
        </section>
    );
};

export default Hero;