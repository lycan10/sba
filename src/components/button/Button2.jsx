import React from 'react'

const Button2 = ({title, size}) => {
  return (
    <div className='button-container'  style={{ background: 'var(--primary-color)', padding: "0.7rem 2rem", borderRadius: '12px', cursor: "pointer"}}>
        <p style={{color: '#f5f5f5', fontSize: size, margin: 0, padding: 0}}>{title}</p> 
        
    </div>
  )
}

export default Button2;