import React from 'react';
import "./principle.css";

const Principles = ({ number, title, content }) => {
  return (
    <div className="principle-item">
      <div className="principles-left">
        <img src= {number}  alt={title} />
      </div>

      <div className="principles-right">
        <h1>{title}</h1>
        <p>{content}</p>
      </div> 
    </div>
  );
};

export default Principles;