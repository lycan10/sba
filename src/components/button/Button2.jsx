import React from 'react';
import { GoArrowUpRight } from "react-icons/go";


const Button = ({title, size, onClick}) => {
  return (
    <div
    onClick={onClick}
    className="button-container button2"
    style={{
      background: "var(--primary-color)",
      borderRadius: "12px",
      cursor: "pointer",
    }}
  >
    <p
      style={{
        color: "#f5f5f5",
        fontSize: size,
        margin: 0,
        padding: 0,
      }}
    >
      {title}
    </p>
  
    <GoArrowUpRight className="icon-animation icon-button2" />
  </div>
  )
}

export default Button