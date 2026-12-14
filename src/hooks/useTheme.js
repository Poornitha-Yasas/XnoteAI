/**
 * @copyright 2024 poornithayasas
 * @license Apache-2.0
 */

import { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const useTheme = () => useContext(ThemeContext);

export { useTheme };
