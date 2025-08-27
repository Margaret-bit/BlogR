import React from 'react'
import './HeroStyle.css'
import img1 from '../assets/illustration-editor-mobile.svg'

const Hero = () => {
  return (
    <div className='the_hero_header'>
      <img src={img1} alt="Illustration" />
      <article className='hero_content'>
        <div className='hero_text1'>
          <h1>Designed for the future</h1>
        </div>
        <div className='hero_text2'>
          <h2>Inroducing an extensible editor</h2>
          <p>
            Blogr features an exceedingly intuitive interface which lets you focus on one thing: creating content. 
            The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, videos, and markdown. Extensibility with plugins and themes provides easy access to add functionality or change the looks of a blog.
          </p>
        </div>
        <div className='hero_text3'>
          <h2>Robust content management</h2>
          <p>
            Blogr offers a powerful content management system that allows you to easily organize and manage your blog posts. With features like tagging, categorization, and a user-friendly interface, you can keep your content structured and accessible.
          </p>
        </div>
      </article>
    </div>
  )
}

export default Hero
