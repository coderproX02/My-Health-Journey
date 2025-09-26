import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
  'aria-describedby'?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled = false,
  className = '',
  icon,
  iconPosition = 'left',
  type = 'button',
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy
}) => {
  const baseClasses = 'font-semibold rounded-xl transition-all duration-300 ease-in-out transform hover:scale-[1.02] focus:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-gradient-primary text-white shadow-card hover:shadow-card-hover',
    secondary: 'bg-gradient-secondary text-white shadow-card hover:shadow-card-hover',
    outline: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 bg-white',
    ghost: 'text-primary-600 hover:bg-primary-50 bg-transparent'
  };
  
  const sizeClasses = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
    xl: 'py-5 px-10 text-xl'
  };
  
  const disabledClasses = 'opacity-50 cursor-not-allowed hover:scale-100 focus:scale-100';
  
  const buttonClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${disabled ? disabledClasses : ''}
    ${className}
  `.trim();

  return (
    <motion.button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {icon && iconPosition === 'left' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </motion.button>
  );
};

export default Button;