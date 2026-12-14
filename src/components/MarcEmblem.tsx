import React from 'react';

interface MarcEmblemProps {
  size?: number;
  className?: string;
}

export const MarcEmblem: React.FC<MarcEmblemProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Emblema Barbearia Marc desde 2017"
    >
      <circle cx="60" cy="60" r="57" fill="#09090B" stroke="#E2E4E9" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="50" stroke="#A1A6B0" strokeOpacity="0.45" strokeWidth="1" />

      <defs>
        <path id="marcTopArc" d="M 22,60 A 38,38 0 1,1 98,60" />
        <path id="marcBottomArc" d="M 24,64 A 36,36 0 0,0 96,64" />
      </defs>

      <text
        fill="#F4F4F2"
        fontSize="9.5"
        fontWeight="700"
        letterSpacing="2.4"
        fontFamily="Barlow Condensed, sans-serif"
      >
        <textPath href="#marcTopArc" startOffset="50%" textAnchor="middle">
          BARBEARIA
        </textPath>
      </text>

      <text
        fill="#F4F4F2"
        fontSize="11.5"
        fontWeight="800"
        letterSpacing="3.2"
        fontFamily="Barlow Condensed, sans-serif"
      >
        <textPath href="#marcBottomArc" startOffset="50%" textAnchor="middle">
          MARC
        </textPath>
      </text>

      {/* Crossed Razor & Scissor Geometry */}
      <line x1="37" y1="76" x2="83" y2="42" stroke="#A1A6B0" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="83" y1="76" x2="37" y2="42" stroke="#A1A6B0" strokeWidth="1.6" strokeLinecap="round" />

      {/* Central Monogram M */}
      <path
        d="M42 74V46L60 63L78 46V74"
        stroke="#F4F4F2"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="85"
        textAnchor="middle"
        fill="#A1A6B0"
        fontSize="6.5"
        fontWeight="600"
        letterSpacing="1.6"
        fontFamily="Manrope, sans-serif"
      >
        2017
      </text>
    </svg>
  );
};
