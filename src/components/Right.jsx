import React from 'react'
import Card from './Card'

const Right = () => {

  return (
    <div className=' w-3/4 flex flex-row  overflow-x-auto flex-nowrap'>
      <Card image='https://i.pinimg.com/736x/5f/cb/0a/5fcb0a5578d81bba2917013c511cc247.jpg' />
      <Card image='https://i.pinimg.com/736x/1b/54/7b/1b547bc0640ab730c3ba5ff99121b7f9.jpg' />
      <Card image='https://i.pinimg.com/1200x/e3/fa/31/e3fa312dd0faf1fa79b8c6279e08f87c.jpg' />
      <Card image='https://i.pinimg.com/736x/f8/48/8b/f8488b86d5bce5ddb207519b0b033049.jpg' />
    </div>
  )
}

export default Right