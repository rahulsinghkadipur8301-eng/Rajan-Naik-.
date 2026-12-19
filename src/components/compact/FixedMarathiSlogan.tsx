import React from 'react';

interface FixedMarathiSloganProps {
  className?: string;
}

/**
 * Approved fixed Marathi identity slogan.
 * MUST remain untranslated across Marathi, Hindi, and English.
 */
export const FixedMarathiSlogan: React.FC<FixedMarathiSloganProps> = ({ className = '' }) => {
  return (
    <p
      className={`rn-slogan notranslate text-center font-semibold tracking-normal select-text ${className}`}
      lang="mr"
      translate="no"
      data-testid="fixed-marathi-slogan"
    >
      <span className="text-[#142F26]">जनतेचा नायक, </span>
      <span className="text-[#C44912]">राजन नाईक.</span>
    </p>
  );
};
