import React from 'react';
import { Link } from 'react-router-dom'; 


const Button = ({ children, onClick, color, size, className, disabled, to, type }) => {
    // Define base styles
    const baseStyle = 'focus:outline-none transition ease-in-out duration-300';

    // Define styles based on props
    const colorStyles = {
        gradient: ' bg-gradient-to-r transition-all duration-300 from-indigo to-cyan text-white gradient-hover',
        // Add more color styles as needed
    };

    const sizeStyles = {
        small: 'text-[10px] font-bold py-1 px-2 rounded-md bg-black text-white ',
        medium: 'px-4 py-2.5 text-base font-medium rounded-md border border-white',
        large: '',
        // Add more size styles as needed
    };

    const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

    // Combine all styles
    const buttonStyles = `rounded-[10px] block text-center cursor-pointer  ${baseStyle} ${colorStyles[color]} ${sizeStyles[size]} ${disabledStyles} ${className}`;

    if (to) {
        // If the 'to' prop is provided, render a Link component
        return (
            <Link to={to} className={buttonStyles} onClick={onClick} disabled={disabled} >
               <span className='relative z-[1]'> {children}</span> 
            </Link>
        );
    } else {
        // If 'to' is not provided, render a regular button
        return (
            <button onClick={onClick} className={buttonStyles} type={type} disabled={disabled}>
               <span className='relative z-[1]'> {children}</span>
            </button>
        );
    }
};



// Default Props
Button.defaultProps = {
    color: 'primary',
    size: 'medium',
    className: '',
    disabled: false,
};

export default Button;