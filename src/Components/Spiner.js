import React from 'react'
import LoadingGif from './spinLoader.gif';


export default function Spiner() {
  return (
    <div className='text-center'>
          <img src={LoadingGif} alt="Loading..." />
    </div>
  )
}
