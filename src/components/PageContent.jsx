import React from 'react'
import Left from './Left'
import Right from './Right'

const PageContent = () => {
  return (
    <div  className='flex flex-row mx-5 gap-20 h-screen overflow-hidden '>
     
        <Left />
        <Right />
        
    </div>
  )
}

export default PageContent
