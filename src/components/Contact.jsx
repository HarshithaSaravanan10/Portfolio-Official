import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for connecting! (Demo Mode)');
    };

    return (
        <div className="w-full max-w-6xl mx-auto py-20 px-6 text-[var(--text-primary)] theme-transition">
            {/* Header Section */}
            <div className="text-center mb-16 space-y-4">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold font-display theme-transition"
                >
                    Get In <span className="text-gradient font-display">Touch</span>
                </motion.h2>
                <div className="w-24 h-1.5 bg-[var(--accent-blue)] mx-auto rounded-full theme-transition" />
                <p className="text-[var(--text-secondary)] max-w-2xl mx-auto text-sm md:text-base px-4 font-medium theme-transition">
                    Eager to begin my professional journey and contribute to meaningful, real-world work. Drop me a message and let's create something amazing together.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                {/* Left Side: Enhanced Contact Form */}
                <motion.form
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    <div className="space-y-3 mb-10">
                        <h3 className="text-2xl font-bold font-display theme-transition">Start a <span className="text-gradient">conversation</span></h3>
                        <p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-base font-medium theme-transition">
                            Feel free to reach out if you’d like to discuss opportunities or connect professionally.
                        </p>
                    </div>
                    <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-widest ml-1 font-bold theme-transition">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formState.name}
                            onChange={handleInputChange}
                            className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-sm px-8 py-5 text-[var(--text-primary)] text-lg focus:outline-none focus:border-[var(--accent-blue)] transition-all placeholder-opacity-50 shadow-sm"
                            placeholder="Full Name"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-widest ml-1 font-bold theme-transition">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formState.email}
                            onChange={handleInputChange}
                            className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-sm px-8 py-5 text-[var(--text-primary)] text-lg focus:outline-none focus:border-[var(--accent-blue)] transition-all placeholder-opacity-50 shadow-sm"
                            placeholder="your.email@example.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="block text-xs uppercase tracking-widest ml-1 font-bold theme-transition">Message</label>
                        <textarea
                            rows={6}
                            name="message"
                            value={formState.message}
                            onChange={handleInputChange}
                            className="w-full bg-[var(--bg-color)] border border-[var(--border-color)] rounded-sm px-8 py-5 text-[var(--text-primary)] text-lg focus:outline-none focus:border-[var(--accent-blue)] transition-all placeholder-opacity-50 resize-none shadow-sm"
                            placeholder="Tell me about your project..."
                        />
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-fit px-12 bg-[var(--accent-blue)] text-[var(--bg-color)] font-bold py-5 rounded-sm shadow-lg shadow-black/10 hover:opacity-90 transition-all flex items-center justify-center gap-3 text-lg !-mt-2 font-display uppercase tracking-widest theme-transition"
                    >
                        Send Message
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    </motion.button>
                </motion.form>

                {/* Right Side: Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                >
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold font-display theme-transition">Let's <span className="text-gradient">Connect</span></h3>
                    </div>

                    <div className="space-y-4">
                        {/* Email Card */}
                        <a href="mailto:harshysaravanan@gmail.com" className="flex items-center gap-6 p-6 watercolor-card border border-[var(--border-color)] rounded-sm shadow-md hover:border-[var(--accent-blue)] transition-all group">
                            <div className="w-14 h-14 rounded-sm bg-[var(--accent-blue)] flex items-center justify-center shadow-lg theme-transition">
                                <svg className="w-6 h-6 text-[var(--bg-color)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest mb-1 font-bold theme-transition">Email</p>
                                <p className="text-sm md:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors theme-transition">harshysaravanan@gmail.com</p>
                            </div>
                        </a>

                        {/* LinkedIn Card */}
                        <a href="https://www.linkedin.com/in/harshitha-saravanan/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 p-6 watercolor-card border border-[var(--border-color)] rounded-sm shadow-md hover:border-[var(--accent-blue)] transition-all group">
                            <div className="w-14 h-14 rounded-sm bg-[var(--accent-blue)] flex items-center justify-center shadow-lg theme-transition">
                                <svg className="w-6 h-6 text-[var(--bg-color)]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest mb-1 font-bold theme-transition">LinkedIn</p>
                                <p className="text-sm md:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors theme-transition">Harshitha Saravanan</p>
                            </div>
                        </a>

                        {/* GitHub Card */}
                        <a href="https://github.com/HarshithaSaravanan10" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 p-6 watercolor-card border border-[var(--border-color)] rounded-sm shadow-md hover:border-[var(--accent-blue)] transition-all group">
                            <div className="w-14 h-14 rounded-sm bg-[var(--accent-blue)] flex items-center justify-center shadow-lg theme-transition">
                                <svg className="w-6 h-6 text-[var(--bg-color)]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-secondary)] uppercase tracking-widest mb-1 font-bold theme-transition">GitHub</p>
                                <p className="text-sm md:text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors theme-transition">HarshithaSaravanan10</p>
                            </div>
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
