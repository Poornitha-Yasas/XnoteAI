/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useRouteError, Link } from 'react-router-dom';

import { ErrorIllustration, SvgIcon } from '../components/Icons';

const ConversationError = () => {
  const error = useRouteError();

  return (
    <div className='h-full flex flex-col items-center justify-center text-center px-4 py-10'>
      <ErrorIllustration className='w-40 h-32 mb-4' />

      <p className='font-display text-displayMedium font-bold bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 dark:from-violet-400 dark:via-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent'>
        {error?.code || 'Oops'}
      </p>

      <p className='text-bodyLarge text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-2 mb-6 max-w-[400px]'>
        {error?.message || 'We could not load this conversation.'}
      </p>

      <Link
        className='btn filled primary'
        to='/'
      >
        <SvgIcon
          name='add'
          className='w-4 h-4'
        />
        <span>Create new chat</span>
        <div className='state-layer'></div>
      </Link>
    </div>
  );
};

export default ConversationError;
