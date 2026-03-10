import React from "react";
import {Trophy} from "lucide-react";
import {Link} from "react-router-dom";

const BrandLogo = ({showText = true, size = 18}) => {
  return (
    <Link to="/home" className="flex items-center gap-3 group">
      <div className="w-8 h-8 bg-brand-primary rounded-fame-sm flex items-center justify-center shadow-lg shadow-brand-primary/10 group-hover:scale-105 transition-transform">
        <Trophy className="text-white fill-white" size={size} />
      </div>
      {showText && (
        <span className="text-lg font-bold tracking-tight hidden sm:block">
          FameQuiz
        </span>
      )}
    </Link>
  );
};

export default BrandLogo;
