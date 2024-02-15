import React from 'react'

function RightArrow({ onClick }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 15 15" fill="none" onClick={onClick}>
      <path d="M15 7.5C15 11.0355 15 12.8033 13.9017 13.9017C12.8033 15 11.0355 15 7.5 15C3.9645 15 2.19671 15 1.09831 13.9017C-9.53674e-07 12.8033 -9.53674e-07 11.0355 -9.53674e-07 7.5C-9.53674e-07 3.9645 -9.53674e-07 2.19671 1.09831 1.09831C2.19671 -9.53674e-07 3.9645 -9.53674e-07 7.5 -9.53674e-07C11.0355 -9.53674e-07 12.8033 -9.53674e-07 13.9017 1.09831C15 2.19671 15 3.9645 15 7.5Z" fill="url(#paint0_linear_1893_414)" />
      <path d="M5.92024 10.6581L8.55092 8.27363C9.25386 7.63653 9.25386 7.36384 8.55092 6.72674L5.92024 4.34229" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <defs>
        <linearGradient id="paint0_linear_1893_414" x1="15" y1="7.5" x2="0" y2="7.5" gradientUnits="userSpaceOnUse">
          <stop stop-color="#30E3EA" />
          <stop offset="0.0001" stop-color="#6722FF" />
          <stop offset="1" stop-color="#30E3EA" />
        </linearGradient>
      </defs>
    </svg>)
}

export default RightArrow