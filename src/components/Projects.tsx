const Projects = () => {
    const projects = [
        {
            title: "Job Portal System",
            description:
                "Full-stack MERN application with authentication, role-based access, and scalable backend architecture.",
        },
        {
            title: "WhatsApp Clone",
            description:
                "Real-time chat application using WebSockets with responsive UI and optimized performance.",
        },
        {
            title: "Task Management App",
            description:
                "Productivity application with clean architecture, state management, and efficient CRUD operations.",
        },
    ];

    return (
        <section id="projects" className="bg-gray-950 text-white py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">
                    Projects
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition"
                        >
                            <h3 className="text-xl font-semibold mb-4">
                                {project.title}
                            </h3>
                            <p className="text-gray-400">
                                {project.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;