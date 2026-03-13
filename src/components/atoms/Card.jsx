import React from "react";

const Card = ({children, className = "", ...props}) => {
  return (
    <div
      className={`bg-brand-card border border-black/5 rounded-fame-xl p-8 shadow-sm ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
