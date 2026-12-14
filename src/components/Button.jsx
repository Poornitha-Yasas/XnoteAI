/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { SvgIcon } from './Icons';

/**
 * Common button
 */
const Button = ({
  classes = '',
  variant = 'filled',
  color = 'primary',
  children,
  ...rest
}) => {
  return (
    <button
      className={`btn ${variant} ${color} ${classes}`}
      {...rest}
    >
      {children}

      <div className='state-layer'></div>
    </button>
  );
};

Button.propTypes = {
  classes: PropTypes.string,
  variant: PropTypes.string,
  color: PropTypes.string,
  children: PropTypes.any,
};

/**
 * Icon button
 */
const IconBtn = ({ classes = '', icon, size = '', children, ...rest }) => {
  const iconSizeClass =
    size === 'small' ? 'w-4 h-4' : size === 'large' ? 'w-5 h-5' : 'w-[19px] h-[19px]';

  return (
    <motion.button
      type='button'
      className={`icon-btn ${size} ${classes}`}
      {...rest}
    >
      {children}

      {!children && icon && (
        <SvgIcon
          name={icon}
          className={iconSizeClass}
        />
      )}

      <div className='state-layer'></div>
    </motion.button>
  );
};

IconBtn.propTypes = {
  classes: PropTypes.string,
  icon: PropTypes.string,
  size: PropTypes.string,
  children: PropTypes.any,
};

/**
 * Extended fab
 */
const ExtendedFab = ({ href, text, classes = '', ...rest }) => {
  return (
    <Link
      to={href}
      className={`extended-fab ${classes}`}
      {...rest}
    >
      <SvgIcon
        name='add'
        className='w-[18px] h-[18px]'
        strokeWidth={2.2}
      />

      <span className='truncate'>{text}</span>

      <div className='state-layer'></div>
    </Link>
  );
};

ExtendedFab.propTypes = {
  href: PropTypes.string,
  text: PropTypes.string,
  classes: PropTypes.string,
};

export { Button, IconBtn, ExtendedFab };
