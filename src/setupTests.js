import { TextEncoder, TextDecoder } from 'util';
import '@testing-library/jest-dom';

// React Router 7 uses these Web APIs; CRA's Jest environment needs the Node equivalents.
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
