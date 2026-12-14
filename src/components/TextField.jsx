/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useState } from 'react';
import PropTypes from 'prop-types';

import { SvgIcon } from './Icons';

const TextField = ({
  classes = '',
  helperText,
  label,
  name,
  placeholder = '',
  fieldClasses = '',
  type = 'text',
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={`text-field-wrapper ${classes}`}>
      {label && (
        <label
          htmlFor={name}
          className='label-text'
        >
          {label}
        </label>
      )}

      <div className='relative'>
        <input
          className={`text-field ${isPassword ? 'pe-11' : ''} ${fieldClasses}`}
          id={name}
          name={name}
          type={resolvedType}
          placeholder={placeholder}
          {...rest}
        />

        {isPassword && (
          <button
            type='button'
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className='absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-small text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant hover:text-light-primary dark:hover:text-dark-secondary transition-colors'
          >
            <SvgIcon
              name={showPassword ? 'eye_off' : 'eye'}
              className='w-[18px] h-[18px]'
            />
          </button>
        )}
      </div>

      {helperText && <p className='helper-text'>{helperText}</p>}
    </div>
  );
};

TextField.propTypes = {
  classes: PropTypes.string,
  helperText: PropTypes.string,
  label: PropTypes.string,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  fieldClasses: PropTypes.string,
  type: PropTypes.string,
};

export default TextField;
