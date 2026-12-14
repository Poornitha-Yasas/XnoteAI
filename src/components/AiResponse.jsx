/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import {
  oneDark,
  oneLight,
} from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useState, useCallback, useMemo } from 'react';

import toTitleCase from '../utils/toTitleCase';
import { useSnackbar } from '../hooks/useSnackbar';
import { useTheme } from '../hooks/useTheme';
import { SvgIcon } from './Icons';
import { iconLogo } from '../assets/assets';

const AiResponse = ({ aiResponse, children }) => {
  const { isDark } = useTheme();
  const { showSnackbar, hideSnackbar } = useSnackbar();
  const [copiedKey, setCopiedKey] = useState(null);

  const codeTheme = isDark ? oneDark : oneLight;

  const handleCopy = useCallback(
    async (text, key) => {
      hideSnackbar();
      try {
        await navigator.clipboard.writeText(String(text));
        setCopiedKey(key);
        showSnackbar({
          message: 'Copied to clipboard',
          timeOut: 2200,
        });
        setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, 2000);
      } catch (err) {
        showSnackbar({ message: err.message, type: 'error' });
      }
    },
    [showSnackbar, hideSnackbar],
  );

  const markdownComponents = useMemo(
    () => ({
      code({ children: codeChildren, className, ...rest }) {
        const match = className?.match(/language-(\w+)/);
        const rawCode = String(codeChildren).replace(/\n$/, '');
        const blockKey = `code-${match?.[1] || 'plain'}-${rawCode.slice(0, 24)}`;
        const isCopied = copiedKey === blockKey;

        return match ? (
          <div className='code-block'>
            <div className='flex items-center justify-between px-4 py-2.5 border-b border-light-outlineVariant/80 dark:border-dark-outlineVariant/80 bg-light-surfaceContainer/70 dark:bg-dark-surfaceContainer/90'>
              <span className='inline-flex items-center gap-1.5 text-labelSmall uppercase tracking-wider text-light-primary dark:text-dark-secondary font-mono'>
                <SvgIcon
                  name='code'
                  className='w-3.5 h-3.5'
                />
                {toTitleCase(match[1])}
              </span>

              <button
                type='button'
                onClick={() => handleCopy(rawCode, blockKey)}
                className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-small text-labelMedium text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant hover:text-light-primary dark:hover:text-dark-secondary hover:bg-light-primaryContainer/60 dark:hover:bg-dark-primaryContainer/40 transition-colors'
                title='Copy code'
              >
                <SvgIcon
                  name={isCopied ? 'check' : 'content_copy'}
                  className='w-3.5 h-3.5'
                />
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <SyntaxHighlighter
              {...rest}
              PreTag='div'
              language={match[1]}
              style={codeTheme}
              customStyle={{
                margin: 0,
                padding: '14px 16px',
                background: 'transparent',
                fontSize: '13.5px',
                lineHeight: '1.65',
              }}
              codeTagProps={{
                style: {
                  fontFamily:
                    "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
                },
              }}
            >
              {rawCode}
            </SyntaxHighlighter>
          </div>
        ) : (
          <code className={className}>{codeChildren}</code>
        );
      },
    }),
    [codeTheme, copiedKey, handleCopy],
  );

  const isResponseCopied = copiedKey === 'full-response';

  return (
    <div className='flex items-start gap-3 sm:gap-4 py-4'>
      <figure className='w-[34px] h-[34px] rounded-medium p-0.5 bg-light-surfaceContainerLowest dark:bg-dark-surfaceContainer border border-light-primary/25 dark:border-dark-primary/40 shadow-elevation1 grid place-items-center shrink-0'>
        <img
          src={iconLogo}
          width={28}
          height={28}
          alt='Xnote AI'
          className='w-7 h-7'
        />
      </figure>

      <div className='flex-1 min-w-0'>
        {children}

        {aiResponse && (
          <>
            <div className='markdown-content'>
              <Markdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {aiResponse}
              </Markdown>
            </div>

            <div className='mt-3 flex items-center gap-2'>
              <button
                type='button'
                onClick={() => handleCopy(aiResponse, 'full-response')}
                className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-small text-labelMedium text-light-onSurfaceVariant dark:text-dark-onSurfaceVariant hover:text-light-primary dark:hover:text-dark-secondary hover:bg-light-primaryContainer/50 dark:hover:bg-dark-primaryContainer/35 transition-colors'
                title='Copy response'
              >
                <SvgIcon
                  name={isResponseCopied ? 'check' : 'content_copy'}
                  className='w-3.5 h-3.5'
                />
                <span>{isResponseCopied ? 'Copied' : 'Copy response'}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

AiResponse.propTypes = {
  aiResponse: PropTypes.string,
  children: PropTypes.any,
};

export default AiResponse;
