const Contact = () => {
    return (
        <section id="contact" className="bg-black text-white py-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-8">
                    Let's Connect
                </h2>

                <p className="text-gray-400 mb-8">
                    I'm always open to discussing new opportunities,
                    collaborations, or interesting projects.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-6">
                    <a
                        href="mailto:your-email@example.com"
                        className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:scale-105 transition"
                    >
                        Email Me
                    </a>

                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="https://github.com/your-username"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;