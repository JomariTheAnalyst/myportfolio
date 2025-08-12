// components/3d/IDLace.tsx
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text, OrbitControls, Float } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

interface TextMeshProps {
  position: [number, number, number];
  rotation: [number, number, number];
  onClick: () => void;
}

function TextMesh({ position, rotation, onClick }: TextMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.1;
      
      // Subtle rotation
      meshRef.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      
      // Scale on hover
      const targetScale = hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Text
        ref={meshRef}
        position={position}
        rotation={rotation}
        fontSize={0.8}
        color={hovered ? '#4F46E5' : '#000000'}
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        STI COLLEGE
        <meshStandardMaterial
          color={hovered ? '#4F46E5' : '#000000'}
          metalness={0.1}
          roughness={0.1}
        />
      </Text>
    </Float>
  );
}

function Scene({ onEasterEggClick }: { onEasterEggClick: () => void }) {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.position.set(0, 0, 5);
  }, [camera]);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <pointLight position={[-10, -10, -10]} color="#4F46E5" intensity={0.3} />
      
      <TextMesh
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
        onClick={onEasterEggClick}
      />
      
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function EasterEggModal({ isOpen, onClose }: EasterEggModalProps) {
  const funFacts = [
    "🎓 STI College is where I honed my programming skills and discovered my passion for technology!",
    "💡 The first program I ever wrote was a simple calculator in C++ during my first year.",
    "🚀 This 3D text is rendered using React Three Fiber - pretty cool, right?",
    "🎯 I spent countless hours in the computer lab perfecting my coding skills.",
    "🌟 STI College taught me not just to code, but to think like a problem solver.",
    "🔥 Fun fact: This entire portfolio is built with Next.js, TypeScript, and lots of coffee!",
  ];

  const [currentFact, setCurrentFact] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentFact(Math.floor(Math.random() * funFacts.length));
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="mx-4 max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-gray-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1, ease: 'easeInOut' }}
                className="mb-4 text-4xl"
              >
                🎉
              </motion.div>
              <h3 className="mb-4 text-xl font-bold">Easter Egg Found!</h3>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-6 text-gray-600 dark:text-gray-300"
              >
                {funFacts[currentFact]}
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="rounded-lg bg-black px-6 py-2 text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
              >
                Awesome!
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function IDLace() {
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleEasterEggClick = () => {
    setClickCount(prev => prev + 1);
    
    // Show easter egg after 3 clicks
    if (clickCount >= 2) {
      setShowEasterEgg(true);
      setClickCount(0);
    }
  };

  return (
    <div className="relative">
      <div className="h-64 w-full">
        <Canvas>
          <Scene onEasterEggClick={handleEasterEggClick} />
        </Canvas>
      </div>
      
      {/* Hint for users */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-gray-500 dark:text-gray-400"
      >
        Click the text to discover something special...
      </motion.div>

      <EasterEggModal
        isOpen={showEasterEgg}
        onClose={() => setShowEasterEgg(false)}
      />
    </div>
  );
}

