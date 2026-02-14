import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Success = () => {
    useEffect(() => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 0 };

        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 100 * (timeLeft / duration);
            // Confetti from different angles
            confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#ff0000', '#ffffff', '#ffd700'] });
            confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#ff0000', '#ffffff', '#ffd700'] });
        }, 200);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="success-container">
            <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -180 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, duration: 1.5 }}
                className="card"
            >
                <h1 className="success-title">It is Written in the Stars! ✨</h1>
                <p className="success-message" style={{ marginBottom: '2rem' }}>Our souls have found their home. ❤️</p>
                <div className="heart-animation">💖</div>
            </motion.div>
        </div>
    );
};

export default Success;
