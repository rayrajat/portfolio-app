'use client';
import { useState } from 'react';

export default function SkillBadge({ 
  skill, 
  className = "",
  onClick,
  icon,
  variant = "default",
  size = "md"
}) {
  const [isHovered, setIsHovered] = useState(false);

  const variants = {
    default: "bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600",
    primary: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800",
    success: "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800",
    accent: "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800",
  };

  const baseClasses = "inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium " +
                     "transition-all duration-200 cursor-default select-none " +
                     "shadow-sm hover:shadow-md active:scale-95";

  const sizeClasses = size === "sm" ? "px-3 py-1 text-xs" :
                     size === "lg" ? "px-5 py-2.5 text-base" : "";

  const cursorClass = onClick ? "cursor-pointer" : "cursor-default";

  return (
    <span
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizeClasses}
        ${cursorClass}
        ${className}
      `.trim()}
    >
      {icon && (
        <span 
          className="transition-transform duration-200" 
          style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
        >
          {icon}
        </span>
      )}
      <span>{skill}</span>
    </span>
  );
}