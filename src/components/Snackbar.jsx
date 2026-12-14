/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';

import { SvgIcon } from './Icons';

const Snackbar = ({ snackbar }) => {
  const isError = snackbar.type === 'error';

  return (
    <AnimatePresence>
      {snackbar.open && (
        <motion.div
          role='status'
          aria-live='polite'
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.05, 0.7, 0.1, 1] }}
          className={`snackbar ${snackbar.type}`}
        >
          <span
            className={`w-6 h-6 rounded-full grid place-items-center shrink-0 ${
              isError
                ? 'bg-light-error/15 dark:bg-dark-error/20 text-light-error dark:text-dark-error'
                : 'bg-light-primary/20 dark:bg-dark-primary/25 text-light-inversePrimary dark:text-dark-secondary'
            }`}
          >
            <SvgIcon
              name={isError ? 'alert' : 'check'}
              className='w-3.5 h-3.5'
              strokeWidth={2.3}
            />
          </span>

          <span>{snackbar.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Snackbar.propTypes = {
  snackbar: PropTypes.object,
};

export default Snackbar;
