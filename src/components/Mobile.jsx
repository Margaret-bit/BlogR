import React from 'react'
import './StyleMobile.css'
import img2 from '../assets/illustration-phones.svg'

const Mobile = () => {
  return (
    <div className="mobile_container">
      <img src={img2} alt="Illustration" />
      <div className="mobile_text">
        <h1>State of the Art Infrastructure</h1>
        <p>
          With reliability and speed in mind, worldwide data centers provide the
          backbone for ultra-fast connectivity. This ensures your content is
          always available, no matter where your users are.
        </p>
      </div>
    </div>
  )
}

export default Mobile
