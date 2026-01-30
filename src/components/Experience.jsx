import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
    {
        company: "NullClass",
        role: "Data Science Intern",
        period: "Sep 2025 – Oct 2025",
        desc: "• Developed 6 end-to-end machine learning projects for detection and classification tasks.\n• Implemented real-time image, video, and voice processing with GUI support and automated logging.\n• Earned a ₹3,000 stipend for project performance.",
        stipend: "₹3,000 Stipend",
        skills: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Flask", "Matplotlib", "Seaborn", "Jupyter Notebook"],
        color: "from-blue-400 to-cyan-300"
    },
    {
        company: "Winways Prism Pvt Ltd",
        role: "Data Science Intern",
        period: "Jun 2025 – Jul 2025",
        desc: "• Built and trained machine learning models using real-world datasets.\n• Deployed machine learning models into practical applications.\n• Applied data science concepts to solve real-world business problems.",
        skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter Notebook"],
        color: "from-blue-400 to-cyan-300"
    },
    {
        company: "ALCHERIGHA IIT Guwahati",
        role: "Data Science Intern",
        period: "May 2025 – Jun 2025",
        desc: "• Applied data science techniques on real-world datasets with effective preprocessing.\n• Developed Speech Detection and Heart Failure Prediction projects.\n• Supported model development and result analysis to improve project outcomes.",
        skills: ["Python", "OpenCV", "TensorFlow/PyTorch", "Scikit-Learn", "Pandas", "NumPy", "Tkinter/Streamlit", "CSV/Excel"],
        color: "from-blue-400 to-cyan-300"
    }
];

const ExperienceCard = ({ exp, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative pl-12 md:pl-20 mb-12 last:mb-0"
        >
            {/* Timeline Dot */}
            <div className="absolute left-0 top-2 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-[var(--accent-blue)] shadow-[0_0_20px_rgba(44,82,130,0.5)] ring-4 ring-[var(--bg-color)] theme-transition">
                <div className="w-3 h-3 bg-[var(--bg-color)] rounded-full animate-pulse" />
            </div>

            <motion.div
                whileHover={{ y: -5 }}
                className="w-full relative"
            >
                {exp.stipend && (
                    <div className="absolute top-[-8px] right-4 md:right-8 z-30">
                        <span className="bg-[var(--accent-peach)] text-[var(--bg-color)] text-xs px-3 py-1.5 rounded-sm border border-[var(--border-color)] shadow-lg font-bold theme-transition uppercase tracking-wider">
                            {exp.stipend}
                        </span>
                    </div>
                )}
                <div className="watercolor-card p-8 rounded-sm border border-[var(--border-color)] relative overflow-hidden group shadow-sm hover:shadow-md transition-all theme-transition">
                    <div className={`absolute inset-0 bg-gradient-to-r ${exp.color} opacity-5 group-hover:opacity-10 transition-opacity`} />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold font-display text-[var(--accent-blue)] mb-1 theme-transition">{exp.role}</h3>
                            <h4 className="text-lg md:text-xl font-bold text-[var(--text-secondary)] font-display theme-transition">
                                @{exp.company}
                            </h4>
                        </div>
                        <span className="shrink-0 inline-block px-4 py-1.5 text-sm font-mono border border-[var(--border-color)] rounded-full text-[var(--text-primary)] dark:text-white font-bold theme-transition whitespace-nowrap bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm h-fit">
                            {exp.period}
                        </span>
                    </div>

                    <p className="text-[var(--text-secondary)] text-sm md:text-base mb-6 font-medium theme-transition whitespace-pre-line leading-relaxed">
                        {exp.desc}
                    </p>

                    {exp.skills && (
                        <div className="flex flex-wrap gap-2.5">
                            {exp.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 text-[10px] md:text-xs rounded-sm bg-[var(--accent-blue)] text-white font-bold uppercase tracking-widest theme-transition shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

const Experience = () => {
    return (
        <div className="w-full min-h-screen py-20 bg-transparent text-[var(--text-primary)] theme-transition">
            <div className="max-w-5xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-left mb-20 space-y-4"
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-display">
                        Work <span className="text-gradient">Experience</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--accent-blue)] rounded-full theme-transition" />
                </motion.div>

                <div className="relative">
                    {/* Vertical Line - Left Aligned */}
                    <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-[var(--accent-blue)] via-[var(--accent-peach)] to-transparent opacity-40 theme-transition" />

                    <div className="flex flex-col">
                        {experiences.map((exp, i) => (
                            <ExperienceCard key={i} exp={exp} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Experience;
