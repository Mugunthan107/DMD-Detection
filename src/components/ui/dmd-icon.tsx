import React from 'react';

interface DMDIconProps {
  className?: string;
  size?: number;
}

const DMDIcon: React.FC<DMDIconProps> = ({ className = "", size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2C10.5 2 9 3 8 4C7 5 6 6.5 6 8C6 9.5 7 11 8 12C9 13 10.5 14 12 14C13.5 14 15 13 16 12C17 11 18 9.5 18 8C18 6.5 17 5 16 4C15 3 13.5 2 12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
              />
      <path
        d="M9 6C9.5 5.5 10.5 5 12 5C13.5 5 14.5 5.5 15 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 10C9.5 9.5 10.5 9 12 9C13.5 9 14.5 9.5 15 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
              />
      <path
        d="M12 16L12 22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 19L15 19"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default DMDIcon;
