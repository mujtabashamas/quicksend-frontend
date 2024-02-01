import React from 'react'

function Exit(props) {
  return (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={props.className}>
  <path d="M21.791 12.1208H9.75" className={`${props.active? 'stroke-black ' :'stroke-white'} group-hover:stroke-black`} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18.8652 9.20483L21.7932 12.1208L18.8652 15.0368" className={`${props.active? 'stroke-black ' :'stroke-white'} group-hover:stroke-black`} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M16.3613 7.63C16.0313 4.05 14.6913 2.75 9.36133 2.75C2.26033 2.75 2.26033 5.06 2.26033 12C2.26033 18.94 2.26033 21.25 9.36133 21.25C14.6913 21.25 16.0313 19.95 16.3613 16.37" className={`${props.active? 'stroke-black ' :'stroke-white'} group-hover:stroke-black`} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>  )
}

export default Exit