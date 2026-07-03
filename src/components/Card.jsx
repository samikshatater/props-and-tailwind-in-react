import React from 'react'

const Card = (props) => {
  return (
    <div>
      <div className=' w-90 ml-20 mt-10 h-160 rounded-4xl relative overflow-hidden'>
        <img
          className='w-full h-full object-cover rounded-4xl absolute inset-0 brightness-85'
          src={props.image}
        />
        <p className='relative z-10  text-2xl  mt-110 ml-10 leading-relaxed text-white text-shadow-2xs'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur voluptate ipsa fuga. Excepturi, nam qui?
        </p>
      </div>
    </div>
  )
}

export default Card
