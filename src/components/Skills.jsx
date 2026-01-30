import React from 'react';
import { motion } from 'framer-motion';

const skillsGrouped = [
    {
        category: "Programming Languages",
        skills: ["Java", "Python", "SQL"]
    },
    {
        category: "Data Science & ML",
        skills: ["Pandas", "NumPy", "Scikit-learn", "Machine Learning", "NLP", "DeepFace", "TensorFlow", "Keras"]
    },
    {
        category: "Web Technologies",
        skills: ["HTML", "CSS", "JavaScript", "Flask", "Streamlit", "MERN"]
    },
    {
        category: "Tools & Libraries",
        skills: ["OpenCV", "Matplotlib", "Seaborn", "Jupyter Notebook"]
    }
];

const Skills = () => {
    return (
        <div className="w-full relative py-20 px-6 md:px-24 overflow-hidden">
            <div className="relative z-10 max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4 font-display theme-transition">
                        <span className="text-gradient">Skills</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--accent-blue)] mx-auto rounded-full theme-transition shadow-sm" />
                </motion.div>

                <div className="space-y-8">
                    {skillsGrouped.map((group, index) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="watercolor-card p-8 md:p-10 rounded-2xl border border-[var(--border-color)] hover:border-[var(--accent-blue)] transition-all shadow-sm hover:shadow-md theme-transition"
                        >
                            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-[var(--accent-blue)] font-display theme-transition">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                {group.skills.map((skill, i) => (
                                    <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                                        transition={{ duration: 0.3, delay: i * 0.05 }}
                                        className="px-6 py-3 rounded-full bg-[var(--accent-blue)] text-white text-sm md:text-base font-bold theme-transition cursor-default whitespace-nowrap shadow-md"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
