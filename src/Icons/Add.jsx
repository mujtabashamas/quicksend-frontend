import React from 'react'

function Add(props) {
  return (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className={props.className}>
  <path d="M12.2754 3V21.55" className={`${props.active? 'stroke-black ' :'stroke-white'} group-hover:stroke-black`} strokeWidth="2.55" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M3 12.2749H21.55" className={`${props.active? 'stroke-black ' :'stroke-white'} group-hover:stroke-black`} strokeWidth="2.55" strokeLinecap="round" strokeLinejoin="round"/>
</svg>  )
}

export default Add