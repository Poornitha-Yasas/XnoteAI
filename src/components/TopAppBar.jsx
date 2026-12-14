/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useEffect, useRef } from 'react';
import {
  useNavigation,
  useNavigate,
  useLoaderData,
  useParams,
  useSubmit,
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PropTypes from 'prop-types';

import logout from '../utils/logout';
import deleteConversation from '../utils/deleteConversation';
import { useToggle } from '../hooks/useToggle';
import { useTheme } from '../hooks/useTheme';

import { IconBtn } from './Button';
import Avatar from './Avatar';
import Menu from './Menu';
import MenuItem from './MenuItem';
import { LinearProgress } from './Progress';
import Logo from './Logo';

const TopAppBar = ({ toggleSidebar }) => {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const loaderData = useLoaderData() || {};
  const conversations = loaderData.conversations?.documents || [];
  const user = loaderData.user || {};
  const params = useParams();
  const submit = useSubmit();

  const [showMenu, setShowMenu] = useToggle();
  const { isDark, toggleTheme } = useTheme();
  const menuRef = useRef(null);

  const isNormalLoad = navigation.state === 'loading' && !navigation.formData;

  const activeConversation = params.conversationId
    ? conversations.find(({ $id }) => params.conversationId === $id)
    : null;

  useEffect(() => {
    if (!showMenu) return undefined;

    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showMenu, setShowMenu]);

  return (
    <header className='relative flex justify-between items-center h-16 px-4 sm:px-6 border-b border-light-outlineVariant/60 dark:border-dark-outlineVariant/60 bg-light-background/80 dark:bg-dark-background/75 backdrop-blur-md z-20'>
      <div className='flex items-center gap-2 min-w-0'>
        <IconBtn
          icon='menu'
          title='Open menu'
          classes='lg:hidden'
          onClick={toggleSidebar}
        />

        <Logo classes='lg:hidden' />

        {/* Desktop active workspace indicator */}
        <div className='hidden lg:flex items-center gap-2.5 min-w-0'>
          <span className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-surfaceContainerLowest/90 dark:bg-dark-surfaceContainer/90 border border-light-outlineVariant/80 dark:border-dark-outlineVariant/80 text-labelMedium text-light-onSurface dark:text-dark-onSurface max-w-[380px]'>
            <span className='w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shrink-0' />
            <span className='truncate'>
              {activeConversation?.title || 'New Workspace'}
            </span>
          </span>
        </div>
      </div>

      <div className='flex items-center gap-1.5'>
        {params.conversationId && activeConversation && (
          <IconBtn
            icon='delete'
            title='Delete conversation'
            classes='lg:hidden hover:!text-light-error dark:hover:!text-dark-error'
            onClick={() => {
              deleteConversation({
                id: params.conversationId,
                title: activeConversation.title,
                submit,
              });
            }}
          />
        )}

        <IconBtn
          icon={isDark ? 'sun' : 'moon'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={toggleTheme}
        />

        <div
          ref={menuRef}
          className='menu-wrapper'
        >
          <IconBtn
            onClick={setShowMenu}
            title='Account menu'
            aria-label='Account menu'
            aria-expanded={showMenu}
            classes='!rounded-full'
          >
            <Avatar name={user.name} />
          </IconBtn>

          <Menu classes={showMenu ? 'active' : ''}>
            <div className='px-3 py-2.5 mb-1 border-b border-light-outlineVariant/70 dark:border-dark-outlineVariant/70'>
              <p className='text-labelLarge font-semibold text-light-onSurface dark:text-dark-onSurface truncate'>
                {user.name || 'Xnote User'}
              </p>
              {user.email && (
                <p className='text-bodySmall text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant truncate mt-0.5'>
                  {user.email}
                </p>
              )}
            </div>

            <MenuItem
              icon='logout'
              labelText='Log out'
              classes='hover:!text-light-error dark:hover:!text-dark-error'
              onClick={() => logout(navigate)}
            />
          </Menu>
        </div>
      </div>

      <AnimatePresence>
        {isNormalLoad && (
          <LinearProgress classes='absolute top-full left-0 right-0 z-10' />
        )}
      </AnimatePresence>
    </header>
  );
};

TopAppBar.propTypes = {
  toggleSidebar: PropTypes.func,
};

export default TopAppBar;
