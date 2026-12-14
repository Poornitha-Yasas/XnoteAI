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

const Register = () => {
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
      <PageTitle title='Create an account' />

      <AuthLayout
        title='Create your account'
        subtitle='Join Xnote to supercharge your ideas, notes, and code.'
        isLoading={navigation.state === 'loading'}
      >
        <Form
          method='POST'
          className='grid grid-cols-1 gap-4'
        >
          <TextField
            type='text'
            name='name'
            label='Full name'
            placeholder='Alex Rivera'
            required={true}
            autoFocus={true}
          />

          <TextField
            type='email'
            name='email'
            label='Email'
            placeholder='you@example.com'
            required={true}
          />

          <TextField
            type='password'
            name='password'
            label='Password'
            placeholder='Create a strong password'
            required={true}
          />

          <Button
            type='submit'
            classes='w-full mt-2'
            disabled={navigation.state === 'submitting'}
          >
            {navigation.state === 'submitting' ? (
              <CircularProgress size='small' />
            ) : (
              'Create account'
            )}
          </Button>
        </Form>

        <p className='text-bodyMedium text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant text-center mt-6'>
          Already have an account?
          <Link
            to='/login'
            className='link text-labelLarge inline-block ms-1.5'
          >
            Sign in
          </Link>
        </p>
      </AuthLayout>
    </>
  );
};

export default Register;
