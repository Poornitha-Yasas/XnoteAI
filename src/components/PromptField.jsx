/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { motion } from 'framer-motion';
import { useRef, useCallback, useState } from 'react';
import { useNavigation, useSubmit, useParams } from 'react-router-dom';

import { SvgIcon } from './Icons';

const PromptField = () => {
  const inputField = useRef();
  const inputFieldContainer = useRef();
  const submit = useSubmit();
  const navigation = useNavigation();
  const { conversationId } = useParams();

  const [placeholderShown, setPlaceholderShown] = useState(true);
  const [isMultiline, setMultiline] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = useCallback(() => {
    if (!inputField.current) return;
    if (inputField.current.innerText === '\n') {
      inputField.current.innerHTML = '';
    }

    setPlaceholderShown(!inputField.current.innerText);
    setMultiline((inputFieldContainer.current?.clientHeight || 0) > 64);
    setInputValue(inputField.current.innerText.trim());
  }, []);

  const moveCursorToEnd = useCallback(() => {
    const editableElem = inputField.current;
    if (!editableElem) return;
    const range = document.createRange();
    const selection = window.getSelection();

    range.selectNodeContents(editableElem);
    range.collapse(false);

    selection.removeAllRanges();
    selection.addRange(range);
  }, []);

  const handlePaste = useCallback(
    (e) => {
      e.preventDefault();
      inputField.current.innerText += e.clipboardData.getData('text');
      handleInputChange();
      moveCursorToEnd();
    },
    [handleInputChange, moveCursorToEnd],
  );

  const handleSubmit = useCallback(() => {
    if (!inputValue || navigation.state === 'submitting') return;

    submit(
      {
        user_prompt: inputValue,
        request_type: 'user_prompt',
      },
      {
        method: 'POST',
        encType: 'application/x-www-form-urlencoded',
        action: `/${conversationId || ''}`,
      },
    );

    inputField.current.innerHTML = '';
    handleInputChange();
  }, [handleInputChange, inputValue, navigation.state, submit, conversationId]);

  const canSubmit = Boolean(inputValue) && navigation.state !== 'submitting';

  return (
    <motion.div
      className={`prompt-field-container ${isMultiline ? 'rounded-large' : ''}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.05, 0.7, 0.1, 1] }}
      ref={inputFieldContainer}
      onClick={() => inputField.current?.focus()}
    >
      <div
        className={`prompt-field ${placeholderShown ? '' : 'after:hidden'}`}
        contentEditable={true}
        role='textbox'
        aria-multiline={true}
        aria-label='Ask Xnote anything'
        data-placeholder='Ask Xnote anything...'
        ref={inputField}
        onInput={handleInputChange}
        onPaste={handlePaste}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
        }}
      />

      <button
        type='button'
        title='Send prompt'
        aria-label='Send prompt'
        disabled={!canSubmit}
        onClick={(e) => {
          e.stopPropagation();
          handleSubmit();
        }}
        className={`w-10 h-10 rounded-medium grid place-items-center shrink-0 transition-[transform,box-shadow,background-color,opacity] duration-short4 ${
          canSubmit
            ? 'bg-gradient-to-tr from-violet-600 via-purple-600 to-fuchsia-500 text-white shadow-glowSm hover:shadow-glowMd hover:brightness-110 active:scale-95'
            : 'bg-light-surfaceContainerHigh dark:bg-dark-surfaceContainerHigh text-light-onSurfaceVariant/50 dark:text-dark-onSurfaceVariant/50 cursor-not-allowed'
        }`}
      >
        <SvgIcon
          name='arrow_up'
          className='w-5 h-5'
          strokeWidth={2.2}
        />
      </button>
    </motion.div>
  );
};

export default PromptField;
