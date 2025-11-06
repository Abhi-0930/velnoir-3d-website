import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text3D, Center, Float } from "@react-three/drei";
import * as THREE from "three";

function RotatingText() {
  const textRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.3;
      textRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <Center>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={textRef}>
          <mesh>
            <torusGeometry args={[1.5, 0.2, 16, 100]} />
            <meshStandardMaterial 
              color="#D4AF37" 
              metalness={0.9} 
              roughness={0.1}
              emissive="#D4AF37"
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      </Float>
    </Center>
  );
}

export const BrandStory = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.3} intensity={2} color="#D4AF37" />
          <spotLight position={[-10, -10, -10]} angle={0.3} intensity={1} />
          <RotatingText />
        </Canvas>
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Animated Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-12"
        >
          <motion.h2
            style={{ rotateY }}
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter"
          >
            Designed in Milan
          </motion.h2>
          
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl font-light tracking-wider text-primary"
          >
            Crafted for the World
          </motion.h3>
        </motion.div>

        {/* Story Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          <p>
            Born from the intersection of Italian craftsmanship and contemporary streetwear,
            VELNOIR represents a new era of luxury fashion.
          </p>
          <p>
            Each piece is meticulously designed and produced in limited quantities,
            ensuring exclusivity and uncompromising quality.
          </p>
          <p>
            We believe in sustainable luxury—where timeless design meets ethical production.
          </p>
        </motion.div>

        {/* Animated Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20"
        >
          <div className="inline-block relative">
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px hsl(var(--primary)/0.5)",
                  "0 0 60px hsl(var(--primary)/0.8)",
                  "0 0 20px hsl(var(--primary)/0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl font-bold tracking-tighter text-primary"
            >
              V
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
