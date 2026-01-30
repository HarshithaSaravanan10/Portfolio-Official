import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="watercolor-card rounded-sm overflow-hidden border border-[var(--border-color)] hover:border-[var(--accent-blue)] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col min-h-[550px]"
        >
            {/* Project Image Header */}
            <div className="h-64 w-full bg-[var(--bg-color)] relative transition-colors flex items-center justify-center p-6 border-b border-[var(--border-color)] overflow-hidden">
                <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain z-10"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                />
                {/* Decorative background splashes */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[var(--accent-blue)] opacity-5 rounded-full blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-color)] to-transparent opacity-20 pointer-events-none" />
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3 font-display text-[var(--accent-blue)] theme-transition leading-tight">
                    {project.title}
                </h3>
                <p className="text-[var(--text-secondary)] mb-6 flex-grow font-medium leading-relaxed theme-transition text-sm md:text-base text-justify">
                    {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto mb-6">
                    {project.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 text-[10px] rounded-sm bg-[var(--accent-blue)] text-white font-bold uppercase tracking-widest theme-transition shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>
                <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 w-fit px-8 py-2.5 bg-gradient-to-r from-[var(--accent-blue)] to-[#63b3ed] text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.412-4.041-1.412-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                    Code
                </motion.a>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projects = [
        {
            title: "Indian Food Classification And Nutrition Analysis",
            desc: "Built a CNN-based image classification model to identify Indian food items and mapped predictions to a nutrition dataset for automated meal analysis, achieving 94% training accuracy and 89% validation accuracy.",
            tags: ["Python", "TensorFlow", "Keras", "Pandas", "NumPy", "Matplotlib"],
            image: "/projects/nutrition.png",
            github: "https://github.com/HarshithaSaravanan10/food-recognition-and-nutrition"
        },
        {
            title: "Nationality, Age And Dress Colour Detection System",
            desc: "Developed an end to end computer vision system for face detection, age prediction using DeepFace, nationality classification using a CNN, and dress colour detection using HSV analysis, achieving 92 percent accuracy and deployed with a Streamlit GUI for real time predictions.",
            tags: ["Python", "OpenCV", "NumPy", "DeepFace", "TensorFlow", "Keras", "Streamlit"],
            image: "/projects/detection.png",
            github: "https://github.com/HarshithaSaravanan10/Nationality-Detection-Model"
        },
        {
            title: "Movie Recommendation System",
            desc: "Developed a movie recommendation model using content-based, collaborative filtering, and deep learning on user ratings data, and deployed predictions via Flask + MySQL.",
            tags: ["Python", "Flask", "MySQL", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Keras", "HTML", "CSS", "JavaScript"],
            image: "/projects/movie.png",
            github: "https://github.com/HarshithaSaravanan10/Cineverse-ai-recommender"
        }
    ];

    return (
        <div className="w-full py-20 px-6 md:px-24">
            <div className="text-center mb-16 space-y-4">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-4xl md:text-5xl font-bold font-display"
                >
                    Featured <span className="text-gradient font-display">Projects</span>
                </motion.h2>
                <div className="w-24 h-1.5 bg-[var(--accent-blue)] mx-auto rounded-full theme-transition" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                {projects.map((p, i) => (
                    <ProjectCard key={i} project={p} index={i} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
