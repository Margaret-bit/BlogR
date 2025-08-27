import React from 'react'
import './HeaderStyle.css'
import Button from './Buttons.jsx'

const Header = () => {
  return (
    <div className='the_head'> 
      <article className='the_header_wrapper'>
        <div className='header_content'>
          <div className='text-container'>
            <h1>Blogr</h1>
            <ul>
              <li>Product</li>
              <li>Company</li>
              <li>Connect</li>
            </ul>
          </div>
          <div className='btn_container'>
            <Button className='btn login_btn' text='Login' />
            <Button className='btn' text='Sign Up' />
          </div>
        </div>
        <div className='text_content'>
          <h2>A modern publishing platform</h2>
          <p>Grow your audience and build your online brand</p>
          <div className='btn_area'>
            <Button className='btn' text='Start for free' />
            <Button className='btn learn_more' text='Learn More' />
          </div>
        </div>
      </article>
    </div>
  )
}

export default Header