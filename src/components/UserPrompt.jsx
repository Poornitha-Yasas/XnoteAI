/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import { useLoaderData } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';

import { useToggle } from '../hooks/useToggle';
import Avatar from './Avatar';
import { IconBtn } from './Button';

const UserPrompt = ({ text }) => {
  const { user } = useLoaderData() || {};
  const [isExpanded, toggleExpand] = useToggle();
  const textBoxRef = useRef();
  const [hasMoreContent, setMoreContent] = useState(false);

  useEffect(() => {
    if (textBoxRef.current) {
      setMoreContent(
        textBoxRef.current.scrollHeight > textBoxRef.current.clientHeight,
      );
    }
  }, [text]);

  return (
    <div className='flex items-start gap-3 sm:gap-4 py-3'>
      <Avatar name={user?.name} />

      <div className='flex-1 min-w-0 rounded-large rounded-tl-extraSmall px-4 py-3 bg-light-primaryContainer/75 dark:bg-dark-primaryContainer/45 border border-light-primary/20 dark:border-dark-primary/30'>
        <div className='flex items-start gap-2'>
          <p
            className={`flex-1 min-w-0 text-bodyLarge text-light-onPrimaryContainer dark:text-dark-onPrimaryContainer whitespace-pre-wrap break-words ${
              !isExpanded ? 'line-clamp-4' : ''
            }`}
            ref={textBoxRef}
          >
            {text}
          </p>

          {hasMoreContent && (
            <IconBtn
              icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
              size='small'
              onClick={toggleExpand}
              title={isExpanded ? 'Collapse prompt' : 'Expand prompt'}
              classes='shrink-0 -me-1 -mt-0.5'
            />
          )}
        </div>
      </div>
    </div>
  );
};

UserPrompt.propTypes = {
  text: PropTypes.string,
};

export default UserPrompt;
