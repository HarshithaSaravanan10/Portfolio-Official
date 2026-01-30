import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Stars } from '@react-three/drei';

const BackgroundPlanet = ({ position, size, speed }) => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * (speed * 0.5);
            meshRef.current.rotation.y = state.clock.getElapsedTime() * (speed * 0.3);
        }
    });

    return (
        <Float speed={speed * 2} rotationIntensity={1} floatIntensity={1}>
            <Sphere ref={meshRef} position={position} args={[size, 16, 16]}>
                <meshStandardMaterial
                    color="currentColor"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </Sphere>
        </Float>
    );
};

const MainBackground = ({ isDark }) => {
    const planets = useMemo(() => [
        { position: [-12, 8, -5], size: 1.5, speed: 1 },
        { position: [12, -8, -8], size: 2.2, speed: 0.8 },
        { position: [-10, -10, -6], size: 1.2, speed: 1.2 },
        { position: [15, 10, -10], size: 1.8, speed: 0.9 },
        { position: [0, 12, -12], size: 2.5, speed: 0.7 },
        { position: [-18, 0, -15], size: 3.5, speed: 0.5 },
        { position: [8, 5, -3], size: 1.0, speed: 1.5 },
        { position: [-5, -5, -4], size: 1.4, speed: 1.1 }
    ], []);

    return (
        <div className="fixed inset-0 z-0 opacity-40 theme-transition overflow-hidden pointer-events-none">
            {/* Watercolor Splashes */}
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#425466]/20 dark:bg-[#425466]/10 rounded-full blur-[100px] theme-transition" />
            <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-[#e3b5a4]/20 dark:bg-[#e3b5a4]/10 rounded-full blur-[120px] theme-transition" />
            <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-[#425466]/15 dark:bg-[#425466]/5 rounded-full blur-[150px] theme-transition" />

            <Canvas camera={{ position: [0, 0, 15], fov: 75 }} className="theme-transition">
                <color attach="background" args={[isDark ? '#121212' : '#fcfaf8']} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color={isDark ? "#94a3b8" : "#e3b5a4"} />

                <group className={isDark ? "text-slate-400" : "text-[var(--accent-blue)]"}>
                    {planets.map((planet, i) => (
                        <BackgroundPlanet key={i} {...planet} />
                    ))}
                </group>

                <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={0.5} />
            </Canvas>
        </div>
    );
};

export default MainBackground;
