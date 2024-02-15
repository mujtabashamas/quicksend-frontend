import React from 'react'

function LeftArrow({ onClick }) {

    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none" onClick={onClick}>
            <path d="M0 7.5C0 3.96447 -9.41126e-08 2.1967 1.09835 1.09835C2.1967 -9.41126e-08 3.96447 0 7.5 0C11.0355 0 12.8033 -9.41126e-08 13.9017 1.09835C15 2.1967 15 3.96447 15 7.5C15 11.0355 15 12.8033 13.9017 13.9017C12.8033 15 11.0355 15 7.5 15C3.96447 15 2.1967 15 1.09835 13.9017C-9.41126e-08 12.8033 0 11.0355 0 7.5Z" fill="url(#paint0_linear_1893_410)" />
            <path d="M9.07976 4.34192L6.44908 6.72637C5.74614 7.36347 5.74614 7.63616 6.44908 8.27326L9.07976 10.6577" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <defs>
                <linearGradient id="paint0_linear_1893_410" x1="0" y1="7.5" x2="15" y2="7.5" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#30E3EA" />
                    <stop offset="0.0001" stop-color="#6722FF" />
                    <stop offset="1" stop-color="#30E3EA" />
                </linearGradient>
            </defs>
        </svg>
    )
}

export default LeftArrow