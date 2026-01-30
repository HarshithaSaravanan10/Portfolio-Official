import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Image, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';

const Hero3D = () => {
    return (
        <>
            <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5} floatingRange={[-0.05, 0.05]}>
                <group>
                    {/* The Portrait - Clean and Natural */}
                    <Image
                        url="/harshitha-main.png"
                        transparent
                        scale={[5.5, 5.5, 1]}
                        position={[0.5, 0, 0]}
                        toneMapped={false}
                    />
                </group>
            </Float>

            {/* Ambient Light for natural skin tones */}
            <ambientLight intensity={1.5} />
            <pointLight position={[5, 5, 5]} intensity={1} />

            {/* Soft Contact Shadow */}
            <ContactShadows
                opacity={0.3}
                scale={10}
                blur={2.5}
                far={4}
                position={[0, -2.5, 0]}
                color="#000000"
            />
        </>
    );
};

const Hero = () => {
    return (
        <div className="w-full min-h-screen relative flex items-center justify-between px-6 md:px-24 overflow-hidden pt-10">

            {/* Right Side: 3D Image Portait */}
            <div className="absolute right-0 top-1/2 -translate-y-[60%] w-1/2 h-[80vh] z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                    <Hero3D />
                </Canvas>
            </div>

            {/* Left Side: Content */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="relative z-10 max-w-3xl text-left mt-[-150px]"
            >
                <div className="space-y-2 mb-8">
                    <p className="text-xl md:text-2xl font-bold text-[var(--accent-blue)] font-display theme-transition">Hi, I'm</p>
                    <h1 className="text-6xl md:text-8xl font-black leading-[1.1] tracking-tight theme-transition">
                        Harshitha<br />
                        <span className="text-gradient font-display">Saravanan</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-bold mt-4 uppercase tracking-wider font-display theme-transition">
                        Software Developer
                    </h2>
                </div>

                <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-12 max-w-2xl leading-relaxed font-medium theme-transition">
                    Designing intelligent, AI-powered solutions that transform complex data into impactful applications—where data, learning, and innovation come together.
                </p>

                <div className="flex flex-wrap md:flex-nowrap items-center gap-4 mb-12">
                    {[
                        <>250+ LeetCode<br />problems solved</>,
                        "ML Expertise",
                        "Full Stack Developer"
                    ].map((content, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="px-6 py-3 watercolor-card text-[var(--text-primary)] font-bold rounded-sm border-2 border-[var(--border-color)] transition-all text-sm md:text-base font-display uppercase tracking-wider shadow-md text-center"
                        >
                            {content}
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-wrap gap-6 mt-4">
                    <a href="#contact">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 watercolor-card text-[var(--text-primary)] font-bold rounded-sm border-2 border-[var(--border-color)] transition-all text-lg font-display uppercase tracking-widest"
                        >
                            Contact
                        </motion.button>
                    </a>

                    <a href="/resume.pdf" download="Harshitha_Saravanan_Resume.pdf">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 watercolor-card text-[var(--text-primary)] font-bold rounded-sm border-2 border-[var(--border-color)] transition-all flex items-center gap-2 text-lg font-display uppercase tracking-widest"
                        >
                            <svg className="w-6 h-6 text-[var(--accent-blue)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                            Download CV
                        </motion.button>
                    </a>

                    <a href="#about">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 watercolor-card text-[var(--text-primary)] font-bold rounded-sm border-2 border-[var(--border-color)] transition-all flex items-center gap-2 text-lg font-display uppercase tracking-widest"
                        >
                            View My Work
                            <span className="text-2xl font-light text-[var(--accent-blue)]">→</span>
                        </motion.button>
                    </a>
                </div>
            </motion.div>
        </div>
    );
};


export default Hero;
