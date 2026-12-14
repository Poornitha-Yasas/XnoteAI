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

const ResetLink = () => {
  const actionData = useActionData();
  const navigation = useNavigation();
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    if (actionData) {
      showSnackbar({
        message: actionData.message,
        type: actionData.ok ? 'info' : 'error',
        timeOut: 8000,
      });
    }
  }, [actionData, showSnackbar]);

  return (
    <>
      <PageTitle title='Reset password' />

      <AuthLayout
        title='Forgot password?'
        subtitle="Enter your email and we'll send you a secure reset link."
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
            helperText='The verification link sent to your email address will be valid for 1 hour.'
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
              'Send reset link'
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

export default ResetLink;
