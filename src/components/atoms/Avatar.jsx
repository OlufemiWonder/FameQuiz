import React from "react";

const Avatar = ({seed = "Scholar", size = "w-8 h-8"}) => (
  <div
    className={`${size} rounded-fame-sm bg-gradient-to-tr from-brand-primary to-brand-primary-light p-0.5`}
  >
    <div className="w-full h-full bg-brand-card rounded-[7px] flex items-center justify-center overflow-hidden">
      <img
        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`}
        alt="Avatar"
        className="w-full h-full object-cover"
      />
    </div>
  </div>
);

export default Avatar;
