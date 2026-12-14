/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { motion } from 'framer-motion';
import { useLoaderData, useLocation } from 'react-router-dom';

import { usePromptPreloader } from '../hooks/userPromptPreloader';

import PageTitle from '../components/PageTitle';
import UserPrompt from '../components/UserPrompt';
import AiResponse from '../components/AiResponse';
import PromptPreloader from '../components/PromptPreloader';

const Conversation = () => {
  const loaderData = useLoaderData() || {};
  const { title = '', chats = [] } = loaderData.conversation || {};
  const { promptPreloaderValue } = usePromptPreloader();
  const location = useLocation();

  return (
    <>
      <PageTitle title={`${title} | Xnote`} />

      <motion.div
        className='max-w-[760px] mx-auto py-4 space-y-2 !will-change-auto'
        initial={!location.state?._isRedirect && { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2, delay: 0.05, ease: 'easeOut' }}
      >
        {chats.map((chat) => (
          <div
            key={chat.$id}
            className='space-y-1'
          >
            <UserPrompt text={chat.user_prompt} />
            <AiResponse aiResponse={chat.ai_response} />
          </div>
        ))}
      </motion.div>

      {promptPreloaderValue && (
        <PromptPreloader promptValue={promptPreloaderValue} />
      )}
    </>
  );
};

export default Conversation;
