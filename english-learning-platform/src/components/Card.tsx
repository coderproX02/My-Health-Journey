import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
  hoverable?: boolean;
  glassmorphism?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  selected = false,
  hoverable = true,
  glassmorphism = false
}) => {
  const baseClasses = 'rounded-xl border transition-all duration-300 ease-in-out';
  
  const interactiveClasses = hoverable || onClick 
    ? 'cursor-pointer transform hover:scale-[1.02] hover:shadow-card-hover' 
    : '';
  
  const selectedClasses = selected 
    ? 'ring-2 ring-primary-500 bg-primary-50 border-primary-200 shadow-card-hover' 
    : '';
  
  const styleClasses = glassmorphism
    ? 'glass-card'
    : `bg-white border-neutral-100 shadow-card ${hoverable ? 'hover:shadow-card-hover' : ''}`;
  
  const cardClasses = `
    ${baseClasses}
    ${interactiveClasses}
    ${selectedClasses}
    ${styleClasses}
    ${className}
  `.trim();

  const MotionCard = motion.div;

  return (
    <MotionCard
      className={cardClasses}
      onClick={onClick}
      whileHover={hoverable || onClick ? { scale: 1.02 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      {children}
    </MotionCard>
  );
};

export default Card;