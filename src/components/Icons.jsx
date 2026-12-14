/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';

const ICON_PATHS = {
  menu: (
    <>
      <path d='M4 7h16' />
      <path d='M4 12h16' />
      <path d='M4 17h12' />
    </>
  ),
  close: (
    <>
      <path d='M6 6l12 12' />
      <path d='M18 6L6 18' />
    </>
  ),
  add: (
    <>
      <path d='M12 5v14' />
      <path d='M5 12h14' />
    </>
  ),
  chat_bubble: (
    <path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' />
  ),
  delete: (
    <>
      <path d='M3 6h18' />
      <path d='M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6' />
      <path d='M19 6l-1 13.5A2 2 0 0 1 16 21.5H8a2 2 0 0 1-2-2L5 6' />
      <path d='M10 11v6' />
      <path d='M14 11v6' />
    </>
  ),
  send: (
    <>
      <path d='M5 12h14' />
      <path d='M13 6l6 6-6 6' />
    </>
  ),
  arrow_up: (
    <>
      <path d='M12 19V5' />
      <path d='M6 11l6-6 6 6' />
    </>
  ),
  arrow_left: (
    <>
      <path d='M19 12H5' />
      <path d='M11 18l-6-6 6-6' />
    </>
  ),
  content_copy: (
    <>
      <rect x='9' y='9' width='12' height='12' rx='2.5' />
      <path d='M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5' />
    </>
  ),
  check: <path d='M5 13l4 4L19 7' />,
  keyboard_arrow_up: <path d='M6 15l6-6 6 6' />,
  keyboard_arrow_down: <path d='M6 9l6 6 6-6' />,
  sun: (
    <>
      <circle cx='12' cy='12' r='4' />
      <path d='M12 2v2.5' />
      <path d='M12 19.5V22' />
      <path d='M4.93 4.93l1.77 1.77' />
      <path d='M17.3 17.3l1.77 1.77' />
      <path d='M2 12h2.5' />
      <path d='M19.5 12H22' />
      <path d='M4.93 19.07l1.77-1.77' />
      <path d='M17.3 6.7l1.77-1.77' />
    </>
  ),
  moon: (
    <path d='M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z' />
  ),
  logout: (
    <>
      <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
      <path d='M16 17l5-5-5-5' />
      <path d='M21 12H9' />
    </>
  ),
  sparkles: (
    <>
      <path d='M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z' />
      <path d='M19 3v3' />
      <path d='M20.5 4.5h-3' />
      <path d='M5 17v3' />
      <path d='M6.5 18.5h-3' />
    </>
  ),
  code: (
    <>
      <path d='M8 9l-4 3 4 3' />
      <path d='M16 9l4 3-4 3' />
      <path d='M13.5 6l-3 12' />
    </>
  ),
  lightbulb: (
    <>
      <path d='M9 18h6' />
      <path d='M10 21h4' />
      <path d='M12 3a6 6 0 0 0-3.5 10.87c.64.48 1 1.24 1 2.04V16h5v-.09c0-.8.36-1.56 1-2.04A6 6 0 0 0 12 3z' />
    </>
  ),
  book: (
    <>
      <path d='M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16z' />
      <path d='M4 18.5A2.5 2.5 0 0 1 6.5 16H20' />
    </>
  ),
  compass: (
    <>
      <circle cx='12' cy='12' r='9' />
      <polygon points='15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5' />
    </>
  ),
  eye: (
    <>
      <path d='M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z' />
      <circle cx='12' cy='12' r='2.8' />
    </>
  ),
  eye_off: (
    <>
      <path d='M3 3l18 18' />
      <path d='M10.6 10.6a2.8 2.8 0 0 0 3.8 3.8' />
      <path d='M9.4 5.8A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16.8 16.8 0 0 1-3.2 4.1' />
      <path d='M6.2 7.5A16.5 16.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5c1.5 0 2.9-.3 4.2-.9' />
    </>
  ),
  alert: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 8v4.5' />
      <circle cx='12' cy='16' r='0.6' fill='currentColor' />
    </>
  ),
  info: (
    <>
      <circle cx='12' cy='12' r='9' />
      <path d='M12 11.5v4.5' />
      <circle cx='12' cy='8.2' r='0.6' fill='currentColor' />
    </>
  ),
};

const SvgIcon = ({ name, className = 'w-5 h-5', strokeWidth = 1.9 }) => {
  const path = ICON_PATHS[name];
  if (!path) return null;

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden='true'
      className={`shrink-0 ${className}`}
    >
      {path}
    </svg>
  );
};

SvgIcon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string,
  strokeWidth: PropTypes.number,
};

const EmptyChatsIllustration = ({ className = 'w-28 h-24' }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 140 110'
    fill='none'
    aria-hidden='true'
    className={className}
  >
    <defs>
      <linearGradient id='empty-orb' x1='24' y1='18' x2='116' y2='96' gradientUnits='userSpaceOnUse'>
        <stop offset='0%' stopColor='#A855F7' stopOpacity='0.28' />
        <stop offset='100%' stopColor='#E879F9' stopOpacity='0.06' />
      </linearGradient>
      <linearGradient id='empty-bubble' x1='38' y1='26' x2='102' y2='82' gradientUnits='userSpaceOnUse'>
        <stop offset='0%' stopColor='#9333EA' />
        <stop offset='100%' stopColor='#6D28D9' />
      </linearGradient>
    </defs>
    <circle cx='70' cy='56' r='44' fill='url(#empty-orb)' />
    <circle cx='70' cy='56' r='34' stroke='#A855F7' strokeOpacity='0.22' strokeDasharray='4 6' />
    <rect x='38' y='32' width='64' height='44' rx='16' fill='url(#empty-bubble)' fillOpacity='0.18' stroke='#A855F7' strokeWidth='1.8' />
    <path d='M56 76l-8 10v-10' fill='#A855F7' fillOpacity='0.22' stroke='#A855F7' strokeWidth='1.8' strokeLinejoin='round' />
    <circle cx='58' cy='54' r='3' fill='#A855F7' />
    <circle cx='70' cy='54' r='3' fill='#C084FC' />
    <circle cx='82' cy='54' r='3' fill='#E879F9' />
    <path d='M108 22l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8 1.8-4.2z' fill='#C084FC' />
  </svg>
);

EmptyChatsIllustration.propTypes = {
  className: PropTypes.string,
};

const ErrorIllustration = ({ className = 'w-44 h-36' }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 200 160'
    fill='none'
    aria-hidden='true'
    className={className}
  >
    <defs>
      <radialGradient id='err-glow' cx='0' cy='0' r='1' gradientUnits='userSpaceOnUse' gradientTransform='translate(100 80) scale(76 62)'>
        <stop offset='0%' stopColor='#A855F7' stopOpacity='0.34' />
        <stop offset='100%' stopColor='#A855F7' stopOpacity='0' />
      </radialGradient>
      <linearGradient id='err-card' x1='46' y1='34' x2='154' y2='126' gradientUnits='userSpaceOnUse'>
        <stop offset='0%' stopColor='#9333EA' />
        <stop offset='100%' stopColor='#4C1D95' />
      </linearGradient>
    </defs>
    <ellipse cx='100' cy='80' rx='82' ry='64' fill='url(#err-glow)' />
    <circle cx='100' cy='80' r='56' stroke='#A855F7' strokeOpacity='0.25' strokeDasharray='5 7' />
    <rect x='54' y='44' width='92' height='68' rx='22' fill='url(#err-card)' fillOpacity='0.22' stroke='#A855F7' strokeWidth='2' />
    <path d='M84 68l10 10m0-10l-10 10' stroke='#E879F9' strokeWidth='2.6' strokeLinecap='round' />
    <path d='M106 68l10 10m0-10l-10 10' stroke='#E879F9' strokeWidth='2.6' strokeLinecap='round' />
    <path d='M84 94c5-5 27-5 32 0' stroke='#C4B5FD' strokeWidth='2.4' strokeLinecap='round' />
    <path d='M156 34l2.2 5.2 5.2 2.2-5.2 2.2-2.2 5.2-2.2-5.2-5.2-2.2 5.2-2.2 2.2-5.2z' fill='#E879F9' />
    <path d='M38 112l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6 1.6-3.8z' fill='#A855F7' />
  </svg>
);

ErrorIllustration.propTypes = {
  className: PropTypes.string,
};

export { SvgIcon, EmptyChatsIllustration, ErrorIllustration };
