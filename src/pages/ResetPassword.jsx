/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { Link, Form, useNavigation, useActionData } from 'react-router-dom';
import { useEffect } from 'react';

import { useSnackbar } from '../hooks/useSnackbar';

import PageTitle from '../components/PageTitle';
import AuthLayout from '../components/AuthLayout';
import TextField from '../components/TextField';
import { Button } from '../components/Button';
import { CircularProgress } from '../components/Progress';
import { SvgIcon } from '../components/Icons';

const ResetPassword = () => {
  const error = useActionData();
  const navigation = useNavigation();
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    if (error?.message) {
      showSnackbar({
        message: error.message,
        type: 'error',
      });
    }
  }, [error, showSnackbar]);

  return (
    <>
      <PageTitle title='New password' />

      <AuthLayout
        title='Set a new password'
        subtitle="Choose a new password you haven't used before (at least 8 characters)."
        isLoading={navigation.state === 'loading'}
      >
        <Form
          method='POST'
          className='grid grid-cols-1 gap-4'
        >
          <TextField
            type='password'
            name='password'
            label='New password'
            placeholder='Enter new password'
            required={true}
            autoFocus={true}
          />

          <Button
            type='submit'
            classes='w-full mt-1'
            disabled={navigation.state === 'submitting'}
          >
            {navigation.state === 'submitting' ? (
              <CircularProgress size='small' />
            ) : (
              'Reset password'
            )}
          </Button>
        </Form>

        <div className='mt-6 text-center'>
          <Link
            to='/login'
            className='link inline-flex items-center gap-1.5 text-labelLarge'
          >
            <SvgIcon
              name='arrow_left'
              className='w-4 h-4'
            />
            <span>Back to sign in</span>
          </Link>
        </div>
      </AuthLayout>
    </>
  );
};

export default ResetPassword;
