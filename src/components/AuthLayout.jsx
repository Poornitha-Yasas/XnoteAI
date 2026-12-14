/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';

import { authBanner } from '../assets/assets';
import { useTheme } from '../hooks/useTheme';
import Logo from './Logo';
import { IconBtn } from './Button';
import { LinearProgress } from './Progress';
import { SvgIcon } from './Icons';

const AuthLayout = ({ title, subtitle, isLoading = false, children }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <div className='relative min-h-dvh w-full p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-[1fr,1.15fr] lg:gap-4 bg-light-background dark:bg-dark-background purple-aura-bg'>
        {/* Left Auth Column */}
        <div className='flex flex-col p-3 sm:p-6'>
          <div className='flex items-center justify-between mb-auto'>
            <Logo />

            <IconBtn
              icon={isDark ? 'sun' : 'moon'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggleTheme}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.05, 0.7, 0.1, 1] }}
            className='w-full max-w-[440px] mx-auto my-8 sm:my-10'
          >
            <div className='rounded-extraLarge p-6 sm:p-8 bg-light-surfaceContainerLowest/90 dark:bg-dark-surfaceContainer/70 border border-light-outlineVariant/80 dark:border-dark-outlineVariant/80 shadow-elevation2 backdrop-blur-sm'>
              <div className='mb-6'>
                <h1 className='font-display text-headlineMedium sm:text-displaySmall font-bold tracking-tight text-light-onBackground dark:text-dark-onBackground'>
                  {title}
                </h1>

                {subtitle && (
                  <p className='text-bodyMedium text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-2'>
                    {subtitle}
                  </p>
                )}
              </div>

              {children}
            </div>
          </motion.div>

          <p className='mt-auto text-center lg:text-left text-bodySmall text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant'>
            &copy; 2026 poornithayasas. All rights reserved.
          </p>
        </div>

        {/* Right Pure-SVG Visual Hero */}
        <div className='hidden lg:block relative rounded-extraLarge overflow-hidden border border-violet-500/25 shadow-elevation4 bg-[#120829]'>
          <img
            src={authBanner}
            alt='Xnote AI purple vector artwork'
            className='w-full h-full object-cover'
          />

          <div className='absolute top-8 left-8 z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-purple-200/25 backdrop-blur-md text-labelMedium text-purple-100'>
            <SvgIcon
              name='sparkles'
              className='w-4 h-4 text-fuchsia-300'
            />
            <span>AI-Powered Workspace</span>
          </div>

          <div className='absolute bottom-10 left-10 right-10 z-10'>
            <p className='font-display text-displayMedium xl:text-displayLarge font-bold leading-tight text-white drop-shadow-sm'>
              Spark your ideas with{' '}
              <span className='bg-gradient-to-r from-violet-300 via-purple-200 to-fuchsia-300 bg-clip-text text-transparent'>
                Xnote.
              </span>
            </p>
            <p className='text-bodyLarge text-purple-100/80 mt-3 max-w-[460px]'>
              Think faster, write cleaner code, and organize every breakthrough
              in one focused workspace.
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isLoading && (
          <LinearProgress classes='fixed top-0 left-0 right-0 z-50' />
        )}
      </AnimatePresence>
    </>
  );
};

AuthLayout.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  isLoading: PropTypes.bool,
  children: PropTypes.node,
};

export default AuthLayout;
