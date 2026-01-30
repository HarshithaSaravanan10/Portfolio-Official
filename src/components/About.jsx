import React from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Image, ContactShadows } from '@react-three/drei';

const AboutPortrait = () => {
    return (
        <>
            <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5} floatingRange={[-0.05, 0.05]}>
                <Image
                    url="/harshitha-main.png"
                    transparent
                    scale={[6.5, 6.5, 1]}
                    toneMapped={false}
                />
            </Float>
            <ambientLight intensity={1.5} />
            <pointLight position={[5, 5, 5]} intensity={1} />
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

const About = () => {
    return (
        <div id="about" className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 md:px-24 py-20 bg-transparent">

            {/* Left Side: Professional 3D Portrait (Bigger, like Home) */}
            <div className="w-full md:w-1/2 flex items-center justify-center order-1 h-[600px] md:h-[700px]">
                <div className="w-full h-full relative">
                    <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                        <AboutPortrait />
                    </Canvas>
                </div>
            </div>

            {/* Right Side: About Me Content */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full md:w-1/2 flex flex-col items-start space-y-8 order-2"
            >
                <div className="space-y-4 w-fit">
                    <h2 className="text-4xl md:text-5xl font-bold whitespace-nowrap font-display theme-transition">
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-[var(--accent-blue)] mx-auto rounded-full theme-transition" />
                </div>

                <div className="space-y-6 text-[var(--text-secondary)] text-base md:text-lg leading-relaxed max-w-xl text-justify font-medium theme-transition">
                    <p>
                        I am an aspiring data professional with hands-on experience gained through internships and real-world projects.
                        My work focuses on building data-driven and web-based solutions, covering the complete process from data preparation
                        and analysis to developing deployment-ready applications with clean user interfaces.
                    </p>
                    <p>
                        Through my internship and project experience, I have applied learning-based techniques to solve practical problems
                        such as prediction systems, automation, and interactive applications. I also bring strong problem-solving skills,
                        supported by consistent practice in data structures and algorithms, enabling me to build efficient, reliable,
                        and scalable solutions.
                    </p>
                </div>


            </motion.div>
        </div>
    );
};


export default About;
