/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useLoaderData, useSubmit, useNavigation } from 'react-router-dom';
import { motion } from 'framer-motion';

import { usePromptPreloader } from '../hooks/userPromptPreloader';
import PromptPreloader from '../components/PromptPreloader';
import { SvgIcon } from '../components/Icons';
import { iconLogo } from '../assets/assets';

const STARTER_PROMPTS = [
  {
    icon: 'lightbulb',
    title: 'Brainstorm ideas',
    subtitle: 'Product concepts & creative angles',
    prompt: 'Give me 5 unique, practical AI micro-SaaS ideas I can build over a weekend.',
  },
  {
    icon: 'code',
    title: 'Write & refine code',
    subtitle: 'Clean patterns & debugging help',
    prompt: 'Write a clean, reusable React custom hook for debouncing search input with an example.',
  },
  {
    icon: 'book',
    title: 'Summarize & explain',
    subtitle: 'Break down complex topics simply',
    prompt: 'Explain how OAuth 2.0 and JWT authentication work together in simple terms.',
  },
  {
    icon: 'compass',
    title: 'Plan a roadmap',
    subtitle: 'Actionable steps & milestones',
    prompt: 'Create a 4-week study plan to go from React intermediate to building production full-stack apps.',
  },
];

const Greetings = () => {
  const { user } = useLoaderData();
  const { promptPreloaderValue } = usePromptPreloader();
  const submit = useSubmit();
  const navigation = useNavigation();

  const firstName = user?.name?.trim().split(/\s+/)[0] || 'there';

  const handleStarterClick = (promptText) => {
    if (navigation.state === 'submitting') return;
    submit(
      {
        user_prompt: promptText,
        request_type: 'user_prompt',
      },
      {
        method: 'POST',
        encType: 'application/x-www-form-urlencoded',
        action: '/',
      },
    );
  };

  return (
    <>
      {promptPreloaderValue ? (
        <PromptPreloader promptValue={promptPreloaderValue} />
      ) : (
        <div className='min-h-full flex flex-col items-center justify-center py-8 sm:py-12'>
          {/* Floating Purple AI Emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.05, 0.7, 0.1, 1] }}
            className='relative mb-6 animate-floatSlow'
          >
            <div className='absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/30 via-purple-500/25 to-fuchsia-500/30 blur-xl' />
            <div className='relative w-16 h-16 rounded-2xl p-1 bg-light-surfaceContainerLowest/90 dark:bg-dark-surfaceContainer/90 border border-light-primary/25 dark:border-dark-primary/40 shadow-glowSm grid place-items-center'>
              <img
                src={iconLogo}
                width={48}
                height={48}
                alt='Xnote AI'
                className='w-12 h-12'
              />
            </div>
          </motion.div>

          {/* Greeting Heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.05, 0.7, 0.1, 1] }}
            className='text-center max-w-[600px] mb-8 sm:mb-10'
          >
            <h1 className='font-display text-displaySmall sm:text-displayMedium font-bold tracking-tight text-light-onBackground dark:text-dark-onBackground'>
              Hello,{' '}
              <span className='bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 dark:from-violet-400 dark:via-purple-400 dark:to-fuchsia-400 bg-clip-text text-transparent'>
                {firstName}
              </span>
            </h1>

            <p className='text-titleMedium sm:text-titleLarge font-normal text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-2'>
              What would you like to explore or build today?
            </p>
          </motion.div>

          {/* Interactive Starter Cards */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.05, 0.7, 0.1, 1] }}
            className='grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-[680px]'
          >
            {STARTER_PROMPTS.map((item) => (
              <button
                key={item.title}
                type='button'
                onClick={() => handleStarterClick(item.prompt)}
                className='group text-left p-4 rounded-large bg-light-surfaceContainerLowest/90 dark:bg-dark-surfaceContainer/75 border border-light-outlineVariant/80 dark:border-dark-outlineVariant/80 hover:border-light-primary/60 dark:hover:border-dark-primary/60 hover:shadow-elevation2 dark:hover:shadow-glowSm transition-[border-color,box-shadow,transform,background-color] duration-short4 hover:-translate-y-0.5'
              >
                <div className='flex items-start gap-3'>
                  <span className='w-9 h-9 rounded-medium bg-light-primaryContainer dark:bg-dark-primaryContainer/60 text-light-primary dark:text-dark-secondary grid place-items-center shrink-0 group-hover:scale-105 transition-transform duration-short4'>
                    <SvgIcon
                      name={item.icon}
                      className='w-[18px] h-[18px]'
                    />
                  </span>

                  <div className='min-w-0'>
                    <p className='font-display text-titleSmall font-semibold text-light-onSurface dark:text-dark-onSurface group-hover:text-light-primary dark:group-hover:text-dark-secondary transition-colors'>
                      {item.title}
                    </p>
                    <p className='text-bodySmall text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant mt-0.5 line-clamp-2'>
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Greetings;
