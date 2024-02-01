import React from 'react'

function HomeIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none" className={props.className}>
    <path d="M3 9.14001L12 2.14001L21 9.14001V20.14C21 20.6704 20.7893 21.1792 20.4142 21.5542C20.0391 21.9293 19.5304 22.14 19 22.14H5C4.46957 22.14 3.96086 21.9293 3.58579 21.5542C3.21071 21.1792 3 20.6704 3 20.14V9.14001Z" className={`${props.active? 'stroke-[#603DFD] ' :'stroke-[#A4A4A4]'}`} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9 22.14V12.14H15V22.14" className={`${props.active? 'stroke-[#603DFD] ' :'stroke-[#A4A4A4]'}`} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  )
}

export default HomeIcon