import React from 'react'

import "./contact.css"

const ContactCard = ({icon, title, content, contact}) => {
  return (
    <div className='Contact-card-container'>
         <div className='Contact-card-image'>
        <img src= {icon} alt= {title || "contact icons"} />
        </div>
        <div className='Contact-card-container-text'>
            <h1>
                {title}
            </h1>
            <p>{content}</p>
            <p style={{color:'black'}} >{contact}</p>
        
        </div>
    </div>
  )
}

export default ContactCard