import {fixedWindow} from './fixed-window.js';
import {slidingWindow} from './sliding-window.js';
import {tokenBucket} from './token-bucket.js';

export const algorithms = {
    "fixed-window": fixedWindow,
    "sliding-window": slidingWindow,
    "token-bucket": tokenBucket,
};