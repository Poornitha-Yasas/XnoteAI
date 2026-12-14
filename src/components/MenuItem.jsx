/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';

import { SvgIcon } from './Icons';

const MenuItem = ({ classes = '', labelText, icon, ...rest }) => {
  return (
    <button
      type='button'
      className={`menu-item ${classes}`}
      {...rest}
    >
      {icon && (
        <SvgIcon
          name={icon}
          className='w-[18px] h-[18px] text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant'
        />
      )}

      <span>{labelText}</span>

      <div className='state-layer'></div>
    </button>
  );
};

MenuItem.propTypes = {
  classes: PropTypes.string,
  labelText: PropTypes.string,
  icon: PropTypes.string,
};

export default MenuItem;
