/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useRouteError, Link, useNavigation } from 'react-router-dom';

import { LinearProgress } from '../components/Progress';
import { ErrorIllustration, SvgIcon } from '../components/Icons';

const RootError = () => {
  const error = useRouteError();
  const navigation = useNavigation();

  return (
    <>
      <div className='min-h-dvh flex flex-col items-center justify-center text-center px-4 py-10 bg-light-background dark:bg-dark-background purple-aura-bg'>
        <ErrorIllustration className='w-44 h-36 mb-4' />

        <p className='font-display text-displayLarge font-bold bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 dark:from-violet-400 dark:via-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent'>
          {error?.status || '404'}
        </p>

        <p className='text-bodyLarge text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-2 mb-6 max-w-[420px]'>
          We couldn&apos;t find the page you&apos;re looking for.
        </p>

        <Link
          className='btn filled primary'
          to='/'
        >
          <SvgIcon
            name='arrow_left'
            className='w-4 h-4'
          />
          <span>Back to home</span>
          <div className='state-layer'></div>
        </Link>
      </div>

      {navigation.state === 'loading' && (
        <LinearProgress classes='fixed top-0 left-0 right-0 z-50' />
      )}
    </>
  );
};

export default RootError;
