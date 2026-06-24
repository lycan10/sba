import React from 'react'
import Button from '../button/Button';
import "./product.css"
import Button2 from '../button/Button2';

const ProductCard = ({
    title,
    content,
    features = [],
    image,
    icon,
    onClick
  }) => {
    return (
      <div className="product-card-container">
        <div className="product-card-left">
          <h2>{title}</h2>
          <p>{content}</p>
  
          <div className="product-card-features">
            {features.map((feature, index) => (
              <div key={index} className="product-card-left-list">
                <img src={icon} alt="" />
                <p>{feature}</p>
              </div>
            ))}
          </div>
          <div onClick={onClick} className='product-button '>    <Button2 size="14px" title="Download Sample" /> </div>
      
        </div>


  
        <div className="product-card-right">
          <img src={image} alt={title} />
        </div>
      </div>
    );
  };

export default ProductCard