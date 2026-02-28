import React from 'react'

const BorderAnimationContainer = ({children}) => {
  return (
    <div className="
      w-full h-full 
      rounded-2xl 
      border border-transparent 
      flex overflow-hidden
      bg-[linear-gradient(#172033,#172033),_linear-gradient(90deg,theme(colors.slate.600/.48),theme(colors.cyan.500),theme(colors.cyan.300),theme(colors.cyan.500))]
      bg-origin-border 
      [background-clip:padding-box,_border-box] 
      [background-size:100%_100%,_200%_100%]
      animate-gradient-x
    ">
      {children}
    </div>
  )
}

export default BorderAnimationContainer