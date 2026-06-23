import React from "react";

import "./portal.css"

const PortalCard = ({ image, title, content }) => {
  return (
    <div className="portal-card">
      {image && (
        <div className="portal-card-img">
          <img src={image} alt={title} />
        </div>
      )}

      <h3>{title}</h3>
      <p>{content}</p>
    </div>
  );
};

export default PortalCard;