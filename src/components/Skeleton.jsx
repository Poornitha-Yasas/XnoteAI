/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { motion } from 'framer-motion';

const SKELETON_WIDTHS = ['w-full', 'w-[88%]', 'w-[64%]'];

const Skeleton = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className='w-full pt-1'
    >
      <div className='flex items-center gap-2 mb-3 text-labelMedium text-light-primary dark:text-dark-secondary'>
        <span className='inline-block w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary animate-pulse' />
        <span>Thinking with Xnote AI...</span>
      </div>

      {SKELETON_WIDTHS.map((widthClass, idx) => (
        <div
          key={idx}
          className={`skeleton ${widthClass}`}
        />
      ))}
    </motion.div>
  );
};

export default Skeleton;
