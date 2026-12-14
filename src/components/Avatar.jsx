/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';

const PURPLE_GRADIENTS = [
  ['#7C3AED', '#C026D3'],
  ['#6D28D9', '#A855F7'],
  ['#9333EA', '#E879F9'],
  ['#5B21B6', '#8B5CF6'],
];

const getInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'X';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getGradient = (name = '') => {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % PURPLE_GRADIENTS.length;
  }
  return PURPLE_GRADIENTS[Math.abs(hash) % PURPLE_GRADIENTS.length];
};

const Avatar = ({ name = 'User', classes = '' }) => {
  const initials = getInitials(name);
  const [startColor, endColor] = getGradient(name);
  const gradientId = `avatar-grad-${initials.toLowerCase()}-${startColor.slice(1)}`;

  return (
    <figure
      className={`avatar ${classes}`}
      title={name}
    >
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 40 40'
        role='img'
        aria-label={name}
        className='w-full h-full'
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1='0'
            y1='0'
            x2='40'
            y2='40'
            gradientUnits='userSpaceOnUse'
          >
            <stop offset='0%' stopColor={startColor} />
            <stop offset='100%' stopColor={endColor} />
          </linearGradient>
        </defs>
        <rect width='40' height='40' rx='20' fill={`url(#${gradientId})`} />
        <text
          x='20'
          y='21'
          textAnchor='middle'
          dominantBaseline='central'
          fill='#FFFFFF'
          fontFamily='Plus Jakarta Sans, DM Sans, system-ui, sans-serif'
          fontSize='14'
          fontWeight='700'
          letterSpacing='0.02em'
        >
          {initials}
        </text>
      </svg>
    </figure>
  );
};

Avatar.propTypes = {
  name: PropTypes.string,
  classes: PropTypes.string,
};

export default Avatar;
