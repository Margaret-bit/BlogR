import React from 'react'
import './FooterStyle.css'
import img3 from '../assets/logo.svg'

const Footer = () => {
  return (
    <div className='footer_container'>
      <article className='footer_content'>
        <div className='footer_logo'>
          <img src={img3} alt="Logo" />
        </div>
        <div className='footer_products'>
          <h3>Products</h3>
          <ul>
            <li>Overview</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonials</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div className='footer_company'>
          <h3>Company</h3>
          <ul>
            <li>About</li>
            <li>Team</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className='footer_contact'>
          <h3>Contact</h3>
          <ul>
            <li>Contact</li>
            <li>Newsletter</li>
            <li>LinkedIn</li>
          </ul>
        </div>
      </article>
    </div>
  )
}

export default Footer
