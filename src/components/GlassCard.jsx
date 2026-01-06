// src/components/GlassCard.jsx
import React from 'react';  
import '../componentStyles/GlassCard.css';

function GlassCard({ title, className, image }) {
  return (
    <div className={`glass-card ${className}`}>
      {/* Si hay una imagen, la renderizamos */}
      {image && <img src={image} alt={title} className="card-icon" />}
      <h2>{title}</h2>
    </div>
  );
}

export default GlassCard;