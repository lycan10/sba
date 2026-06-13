import React from 'react'

const AboutCard = ({icon, title, content}) => {
  return (
    <div className='about-card-container' style={{ display:'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start' , background: '#ffffff', padding: "2rem", borderRadius: '30px', border: '0.5px solid #e6e6e6'}}>
        <div className='about-card-icon' style={{ background: '#fbfcfb', padding: "1.5rem", borderRadius: '100px', marginBottom:'1.5rem'}}>
            <img src={icon} alt="sba-about-icons" />
        </div>
          <h2 style={{fontFamily: "inter, san-serif", fontSize: '20px', fontWeight: '700'}}>{title}</h2>
          <p style={{textAlign: 'start', fontSize: '19px'}}>{content}</p> 
    </div>
  )
}

export default AboutCard