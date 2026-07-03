import React from 'react'
import { ArrowUpRight } from 'lucide-react'

const Left = () => {
  return (
    <div className='h-screen w-1/5 flex flex-col p-8 mt-10'>
        <h3 className='text-5xl font-bold leading-snug mb-15'>Prospective <br/> Customer <br /> Segmentation</h3>
        <p className='w-70 text-2xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse voluptates sequi rem amet quaerat voluptate!</p>
        <ArrowUpRight size={60} strokeWidth={3} className='text-black mt-50 ' />
    </div>
  )
}

export default Left