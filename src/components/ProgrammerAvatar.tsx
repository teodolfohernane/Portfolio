import React from 'react';
import { motion } from 'framer-motion';

const ProgrammerAvatar: React.FC = () => {
  return (
    <div className="fixed bottom-8 right-8 z-20 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="relative"
      >
        {/* Programmer Avatar */}
        <div className="relative w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-2xl border-2 border-cyan-400/50 overflow-hidden">
          <img 
            src="https://media.giphy.com/media/bGgsc5mWoryfgKBx1u/giphy.gif?v=1" 
            alt="Stressed Developer"
            className="w-full h-full object-cover rounded-full"
          />
          
          {/* Coding Status Indicator */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
          />
          
          {/* Typing Animation Text */}
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap"
          >
            typing...
          </motion.div>
        </div>

        {/* Code Lines */}
        <div className="absolute -left-32 top-8 space-y-2">
          {[
            { text: 'const coding = true;', delay: 0 },
            { text: 'while(coding) {', delay: 0.5 },
            { text: '  learn();', delay: 1 },
            { text: '  code();', delay: 1.5 },
            { text: '  deploy();', delay: 2 },
            { text: '}', delay: 2.5 }
          ].map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: line.delay }}
              className="text-xs font-mono text-cyan-400 bg-black/50 px-2 py-1 rounded"
            >
              {line.text}
            </motion.div>
          ))}
        </div>

        {/* Floating Tech Icons */}
        <div className="absolute -left-16 -top-8">
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-2xl"
          >
            ⚛️
          </motion.div>
        </div>

        <div className="absolute -left-12 -bottom-4">
          <motion.div
            animate={{ 
              y: [0, -6, 0],
              rotate: [0, 3, -3, 0]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="text-lg"
          >
            🟨
          </motion.div>
        </div>

        {/* Floating Text */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ 
              y: [0, -5, 0],
              opacity: [0.9, 1, 0.9]
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="text-base font-bold text-white bg-black/80 px-4 py-3 rounded-lg border-2 border-cyan-400 shadow-lg backdrop-blur-sm"
          >
            HAHA! 😅
          </motion.div>
        </div>

        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.line
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1 }}
            x1="50%"
            y1="50%"
            x2="20%"
            y2="30%"
            stroke="#22d3ee"
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.3"
          />
          <motion.line
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
            x1="50%"
            y1="50%"
            x2="25%"
            y2="70%"
            stroke="#22d3ee"
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.3"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default ProgrammerAvatar;
