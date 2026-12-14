/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

import { logoLight, logoDark } from '../assets/assets';

const Logo = ({ classes = '' }) => {
  return (
    <Link
      to='/'
      className={`inline-flex items-center min-w-max max-w-max h-8 focus:outline-none ${classes}`}
    >
      <img
        src={logoLight}
        width={148}
        height={32}
        alt='Xnote AI logo'
        className='h-8 w-auto dark:hidden'
      />

      <img
        src={logoDark}
        width={148}
        height={32}
        alt='Xnote AI logo'
        className='h-8 w-auto hidden dark:block'
      />
    </Link>
  );
};

Logo.propTypes = {
  classes: PropTypes.string,
};

export default Logo;
