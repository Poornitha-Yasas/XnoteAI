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

const Login = () => {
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
      <PageTitle title='Login' />

      <AuthLayout
        title='Welcome back'
        subtitle='Sign in to continue your Xnote conversations.'
        isLoading={navigation.state === 'loading'}
      >
        <Form
          method='POST'
          className='grid grid-cols-1 gap-4'
        >
          <TextField
            type='email'
            name='email'
            label='Email'
            placeholder='you@example.com'
            required={true}
            autoFocus={true}
          />

          <TextField
            type='password'
            name='password'
            label='Password'
            placeholder='Enter your password'
            required={true}
          />

          <div className='text-right -mt-1'>
            <Link
              to='/reset-link'
              className='link text-labelMedium inline-block'
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type='submit'
            classes='w-full mt-1'
            disabled={navigation.state === 'submitting'}
          >
            {navigation.state === 'submitting' ? (
              <CircularProgress size='small' />
            ) : (
              'Sign in'
            )}
          </Button>
        </Form>

        <p className='text-bodyMedium text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant text-center mt-6'>
          Don&apos;t have an account?
          <Link
            to='/register'
            className='link text-labelLarge inline-block ms-1.5'
          >
            Create an account
          </Link>
        </p>
      </AuthLayout>
    </>
  );
};

export default Login;
