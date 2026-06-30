import React from 'react'
import Slider from '../components/Slider'
import Latestmovie from '../components/Latestmovie'
import Newsletter from '../components/Newsletter'

function Home() {
  return (
    <>
        <Slider />
        <Latestmovie />
        <div className='bg-gray-200 py-12'>
          <Newsletter/>
        </div>
    </>
  )
}

export default Home