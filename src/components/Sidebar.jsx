/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import { NavLink, useLoaderData, useSubmit, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';

import deleteConversation from '../utils/deleteConversation';

import Logo from './Logo';
import { ExtendedFab, IconBtn } from './Button';
import { SvgIcon, EmptyChatsIllustration } from './Icons';

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const loaderData = useLoaderData() || {};
  const conversationData = loaderData.conversations?.documents || [];
  const { conversationId } = useParams();
  const submit = useSubmit();

  return (
    <>
      <motion.aside
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={`sidebar ${isSidebarOpen ? 'active' : ''}`}
      >
        <div className='sidebar-inner'>
          {/* Brand Header */}
          <div className='h-16 flex items-center justify-between px-2 mb-2'>
            <Logo />

            <IconBtn
              icon='close'
              size='small'
              title='Close sidebar'
              classes='lg:hidden'
              onClick={toggleSidebar}
            />
          </div>

          {/* Primary New Chat CTA */}
          <div className='mb-4'>
            <ExtendedFab
              href='/'
              text='New chat'
              onClick={toggleSidebar}
              disabled={!conversationId}
            />
          </div>

          {/* Conversation History */}
          <div className='overflow-y-auto -me-1 pe-1'>
            <div className='flex items-center justify-between px-2.5 mb-2'>
              <p className='text-labelSmall uppercase tracking-wider text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant'>
                Recent chats
              </p>

              {conversationData.length > 0 && (
                <span className='text-labelSmall px-2 py-0.5 rounded-full bg-light-primaryContainer dark:bg-dark-primaryContainer/60 text-light-primary dark:text-dark-secondary'>
                  {conversationData.length}
                </span>
              )}
            </div>

            {conversationData.length === 0 ? (
              <div className='flex flex-col items-center justify-center text-center px-4 py-8 rounded-large border border-dashed border-light-outlineVariant/80 dark:border-dark-outlineVariant/80 bg-light-surfaceContainerLowest/50 dark:bg-dark-surfaceContainer/35 mt-2'>
                <EmptyChatsIllustration className='w-24 h-20 mb-2' />
                <p className='text-titleSmall text-light-onSurface dark:text-dark-onSurface'>
                  No conversations yet
                </p>
                <p className='text-bodySmall text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-1'>
                  Ask Xnote anything to start your first purple thread.
                </p>
              </div>
            ) : (
              <nav className='space-y-1'>
                {conversationData.map((item) => (
                  <div
                    key={item.$id}
                    className='relative group'
                  >
                    <NavLink
                      to={item.$id}
                      className='nav-link'
                      title={item.title}
                      onClick={toggleSidebar}
                    >
                      <SvgIcon
                        name='chat_bubble'
                        className='w-4 h-4 opacity-75'
                      />

                      <span className='truncate'>{item.title}</span>

                      <div className='state-layer'></div>
                    </NavLink>

                    <IconBtn
                      icon='delete'
                      size='small'
                      classes='absolute top-1/2 right-1 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 hover:!text-light-error dark:hover:!text-dark-error hidden lg:grid'
                      title='Delete conversation'
                      onClick={() => {
                        deleteConversation({
                          id: item.$id,
                          title: item.title,
                          submit,
                        });
                      }}
                    />
                  </div>
                ))}
              </nav>
            )}
          </div>

          {/* Sidebar Footer */}
          <div className='mt-3 py-3 px-2.5 flex items-center justify-between text-bodySmall text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant border-t border-light-outlineVariant/70 dark:border-dark-outlineVariant/70'>
            <span className='inline-flex items-center gap-1.5 font-medium'>
              <span className='w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500' />
              Xnote AI
            </span>
            <span className='truncate opacity-75'>&copy; 2026 poornithayasas</span>
          </div>
        </div>
      </motion.aside>

      <div
        className={`overlay ${isSidebarOpen ? 'active' : ''}`}
        onClick={toggleSidebar}
      ></div>
    </>
  );
};

Sidebar.propTypes = {
  isSidebarOpen: PropTypes.bool,
  toggleSidebar: PropTypes.func,
};

export default Sidebar;
