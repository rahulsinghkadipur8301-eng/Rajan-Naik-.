import React from 'react';

interface FixedMarathiSloganProps {
  className?: string;
}

/**
 * Approved fixed Marathi identity slogan for the Navy hero.
 * MUST remain untranslated across Marathi, Hindi, and English.
 * First half: Pure White (#FFFFFF) | Second half: Premium Gold (#FFBE68).
 */
export const FixedMarathiSlogan: React.FC<FixedMarathiSloganProps> = ({ className = '' }) => {
  return (
    <p
      className={`rn-slogan notranslate text-center font-semibold tracking-normal select-text ${className}`}
      lang="mr"
      translate="no"
      data-testid="fixed-marathi-slogan"
      style={{ textShadow: '0 2px 14px rgba(11, 23, 43, 0.78)' }}
    >
      <span className="text-[#FFFFFF]">जनतेचा नायक, </span>
      <span className="text-[#FFBE68]">राजन नाईक.</span>
    </p>
  );
};
