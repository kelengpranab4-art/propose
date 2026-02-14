import React from 'react';
import { motion } from 'framer-motion';

const Landing = ({ onStart }) => {
  return (
    <div className="landing-container">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] }}
        className="card"
      >
        <h1 className="title">My Dearest...</h1>
        <p className="subtitle">In the tapestry of time, a moment awaits us.</p>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px var(--primary-color)" }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
          onClick={onStart}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Unveil the Question
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Landing;
