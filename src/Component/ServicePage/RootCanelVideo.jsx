import React from 'react'

const RootCanelVideo = () => {
  return (
    <div className='container'>
       <div className="relative p-10 pb-[56.25%] h-0 overflow-hidden rounded-lg">
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src="https://www.youtube.com/embed/UDjpQ8YT3DI"
        title="YouTube video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
    </div>
  )
}

export default RootCanelVideo
