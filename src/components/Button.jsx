import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-light px-6 py-3 rounded-md shadow-sm hover:shadow-md",
    secondary: "bg-secondary text-primary hover:bg-opacity-80 px-6 py-3 rounded-md shadow-sm",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-md",
    ghost: "text-primary hover:bg-primary/10 px-4 py-2 rounded-md",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
