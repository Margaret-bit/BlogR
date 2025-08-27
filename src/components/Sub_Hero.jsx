import React from 'react'
import './Style_sub.css'
import img1 from '../assets/illustration-laptop-desktop.svg'

const Sub_Hero = () => {
  return (
    <div className='sub_hero_header'>
       <img src={img1} alt="Illustration" />
            <article className='hero'>
              <div className='hero_text2'>
                <h2>Free, open, simple</h2>
                <p>
                  Blogr features an exceedingly intuitive interface which lets you focus on one thing: creating content. 
                  The editor supports management of multiple blogs and allows easy manipulation of embeds such as images, videos, and markdown. Extensibility with plugins and themes provides easy access to add functionality or change the looks of a blog.
                </p>
              </div>
              <div className='hero_text3'>
                <h2>Powerful tooling</h2>
                <p>
                  Blogr offers a powerful content management system that allows you to easily organize and manage your blog posts. With features like tagging, categorization, and a user-friendly interface, you can keep your content structured and accessible.
                </p>
              </div>
            </article>
    </div>
  )
}

export default Sub_Hero
