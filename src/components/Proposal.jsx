import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Proposal = ({ onYes }) => {
    const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
    const [yesScale, setYesScale] = useState(1);
    const [noText, setNoText] = useState("No, I cannot...");

    const pleas = [
        "Are you certain, my love?",
        "My heart would break...",
        "Think of our destiny!",
        "Do not deny fate!",
        "Is there no hope?",
        "You are my stars...",
        "Don't extinguish the light!",
        "I implore you...",
        "Listen to your heart...",
        "Surely, you jest?",
        "This cannot be the end!",
        "Give love a chance...",
    ];

    const handleNoInteraction = () => {
        // Move the No button
        const x = Math.random() * 300 - 150;
        const y = Math.random() * 300 - 150;
        setNoButtonPosition({ x, y });

        // Grow the Yes button
        setYesScale(prev => prev + 0.3);

        // Change No button text
        const randomPlea = pleas[Math.floor(Math.random() * pleas.length)];
        setNoText(randomPlea);
    };

    return (
        <div className="proposal-container">
            <motion.div
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="card"
            >
                <h1 className="question">Do you love me?</h1>
                <p className="subtitle" style={{ marginBottom: '2rem' }}>The universe waits for your answer.</p>
                <div className="buttons">
                    <motion.button
                        whileHover={{ scale: 1.1 * yesScale, boxShadow: "0 0 30px var(--accent-color)" }}
                        whileTap={{ scale: 0.9 }}
                        animate={{ scale: yesScale }}
                        style={{ transformOrigin: 'center' }}
                        className="btn-yes"
                        onClick={onYes}
                    >
                        Yes, Forever ❤️
                    </motion.button>
                    <motion.button
                        animate={{ x: noButtonPosition.x, y: noButtonPosition.y, opacity: [0.8, 1, 0.8] }}
                        transition={{ opacity: { repeat: Infinity, duration: 2 } }}
                        onHoverStart={handleNoInteraction}
                        onClick={handleNoInteraction}
                        className="btn-no"
                    >
                        {noText}
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};

export default Proposal;
