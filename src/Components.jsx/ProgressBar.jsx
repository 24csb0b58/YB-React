import React from 'react'

const ProgressBar = ({steps}) => {
    const progress={
        1:"20%",
        2:"40%",
        3: "60%",
        4: "80%",
        5: "100%",
    }
  return (
    <div className='w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-10'>
        <div className='h-full bg-blue-600 transition-all duration-500'
             style={{width:progress[steps]}}>
                {/* //width will be increse according to step going on */}
        </div>

    </div>
  )
}

export default ProgressBar