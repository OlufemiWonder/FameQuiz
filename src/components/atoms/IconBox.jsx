import React from "react";

const IconBox = ({
  icon: Icon,
  colorClass = "bg-brand-primary",
  className = "",
}) => {
  return (
    <div
      className={`w-12 h-12 ${colorClass.replace("bg-", "bg-")}/10 rounded-fame-md flex items-center justify-center text-brand-primary ${className}`}
    >
      {Icon}
    </div>
  );
};

export default IconBox;
