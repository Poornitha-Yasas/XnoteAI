/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import {
  Outlet,
  useParams,
  useNavigation,
  useActionData,
} from 'react-router-dom';

import { useToggle } from './hooks/useToggle';
import { useSnackbar } from './hooks/useSnackbar';
import { usePromptPreloader } from './hooks/userPromptPreloader';

import PageTitle from './components/PageTitle';
import TopAppBar from './components/TopAppBar';
import Sidebar from './components/Sidebar';
import Greetings from './pages/Greetings';
import PromptField from './components/PromptField';

const App = () => {
  const params = useParams();
  const navigation = useNavigation();
  const actionData = useActionData();
  const chatHistoryRef = useRef();

  const [isSidebarOpen, toggleSidebar] = useToggle();
  const { promptPreloaderValue } = usePromptPreloader();
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    const chatHistory = chatHistoryRef.current;
    if (promptPreloaderValue && chatHistory) {
      chatHistory.scroll({
        top: chatHistory.scrollHeight - chatHistory.clientHeight,
        behavior: 'smooth',
      });
    }
  }, [promptPreloaderValue]);

  useEffect(() => {
    if (actionData?.conversationTitle) {
      showSnackbar({
        message: `Deleted '${actionData.conversationTitle}' conversation.`,
      });
    }
  }, [actionData, showSnackbar]);

  const isNormalLoad = navigation.state === 'loading' && !navigation.formData;

  return (
    <>
      <PageTitle title='Xnote - chat to supercharge your ideas' />

      <div className='lg:grid lg:grid-cols-[288px,1fr] bg-light-background dark:bg-dark-background'>
        {/* Sidebar */}
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />

        {/* Workspace */}
        <div className='h-dvh grid grid-rows-[max-content,minmax(0,1fr),max-content] purple-aura-bg relative'>
          <TopAppBar toggleSidebar={toggleSidebar} />

          {/* Main scrollable chat area */}
          <div
            ref={chatHistoryRef}
            className='px-4 sm:px-6 pb-6 flex flex-col overflow-y-auto'
          >
            <div className='max-w-[820px] w-full mx-auto grow'>
              {isNormalLoad ? null : params.conversationId ? (
                <Outlet />
              ) : (
                <Greetings />
              )}
            </div>
          </div>

          {/* Prompt composer dock */}
          <div className='bg-gradient-to-t from-light-background via-light-background/95 to-transparent dark:from-dark-background dark:via-dark-background/95 dark:to-transparent pt-2'>
            <div className='max-w-[850px] px-4 sm:px-6 w-full mx-auto'>
              <PromptField />

              <motion.p
                initial={{ opacity: 0, translateY: '-4px' }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ duration: 0.25, delay: 0.4, ease: 'easeOut' }}
                className='text-bodySmall text-center text-light-onSurfaceVariant/80 dark:text-dark-onSurfaceVariant/75 py-2.5'
              >
                Xnote AI can make mistakes — verify important information.
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
