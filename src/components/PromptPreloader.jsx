/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import PropTypes from 'prop-types';

import UserPrompt from './UserPrompt';
import AiResponse from './AiResponse';
import Skeleton from './Skeleton';

const PromptPreloader = ({ promptValue }) => {
  return (
    <div className='max-w-[760px] mx-auto py-2'>
      <UserPrompt text={promptValue} />

      <AiResponse>
        <Skeleton />
      </AiResponse>
    </div>
  );
};

PromptPreloader.propTypes = {
  promptValue: PropTypes.string,
};

export default PromptPreloader;
