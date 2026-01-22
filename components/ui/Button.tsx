import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold tracking-tight transition-all duration-300 uppercase relative overflow-hidden group focus:outline-none";
  
  const variants = {
    primary: "bg-brand-500 text-black border border-brand-500 shadow-[0_0_20px_rgba(211,253,80,0.4)]",
    secondary: "bg-white text-black border border-transparent",
    outline: "bg-transparent border border-gray-600 text-smoke hover:border-brand-500 hover:text-brand-500"
  };

  const sizes = {
    sm: "px-5 py-2 text-xs",
    md: "px-8 py-3 text-sm",
    lg: "px-10 py-5 text-base"
  };

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${sizes[size]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2 transition-colors duration-300">{children}</span>
      
      {/* Liquid Fill Effect for Primary */}
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white transform scale-y-0 origin-bottom transition-transform duration-300 group-hover:scale-y-100 z-0"></div>
      )}

      {/* Color Fill Effect for Secondary */}
      {variant === 'secondary' && (
        <div className="absolute inset-0 bg-brand-500 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 z-0"></div>
      )}
    </button>
  );
};

export default Button;