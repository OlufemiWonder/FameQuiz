import React from "react";
import {Search} from "lucide-react";

const SearchInput = ({placeholder = "Search...", className = ""}) => (
  <div className={`relative group ${className}`}>
    <Search
      className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted group-focus-within:text-brand-primary transition-colors"
      size={16}
    />
    <input
      type="text"
      placeholder={placeholder}
      className="w-full bg-white/50 border border-black/5 rounded-fame-md py-2.5 pl-12 pr-4 text-sm font-medium focus:outline-none focus:border-brand-primary/30 transition-all text-slate-900"
    />
  </div>
);

export default SearchInput;
