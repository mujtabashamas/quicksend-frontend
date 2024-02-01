import React from 'react'

function MojIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none" className={props.className}>
      <path d="M20 21.14V19.14C20 18.0791 19.5786 17.0617 18.8284 16.3116C18.0783 15.5614 17.0609 15.14 16 15.14H8C6.93913 15.14 5.92172 15.5614 5.17157 16.3116C4.42143 17.0617 4 18.0791 4 19.14V21.14" className={`${props.active? 'stroke-[#603DFD] ' :'stroke-[#A4A4A4]'}`} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 11.14C14.2091 11.14 16 9.34915 16 7.14001C16 4.93088 14.2091 3.14001 12 3.14001C9.79086 3.14001 8 4.93088 8 7.14001C8 9.34915 9.79086 11.14 12 11.14Z" className={`${props.active? 'stroke-[#603DFD] ' :'stroke-[#A4A4A4]'}`} stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  )
}

export default MojIcon