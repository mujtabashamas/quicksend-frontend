import React from 'react'

function TrashBin(props) {
  return (
<svg xmlns="http://www.w3.org/2000/svg" width="33" height="33" viewBox="0 0 33 33" fill="none" className={props.className}>
  <mask id="mask0_656_2015"  maskUnits="userSpaceOnUse" x="0" y="0" width="33" height="33">
    <rect width="33" height="33" fill="#D9D9D9"/>
  </mask>
  <g mask="url(#mask0_656_2015)">
    <path d="M9.61133 28.875C8.85508 28.875 8.20768 28.6057 7.66914 28.0672C7.1306 27.5286 6.86133 26.8813 6.86133 26.125V8.25H5.48633V5.5H12.3613V4.125H20.6113V5.5H27.4863V8.25H26.1113V26.125C26.1113 26.8813 25.842 27.5286 25.3035 28.0672C24.765 28.6057 24.1176 28.875 23.3613 28.875H9.61133ZM23.3613 8.25H9.61133V26.125H23.3613V8.25ZM12.3613 23.375H15.1113V11H12.3613V23.375ZM17.8613 23.375H20.6113V11H17.8613V23.375Z" fill="#1A1A1A"/>
  </g>
</svg>  )
}

export default TrashBin