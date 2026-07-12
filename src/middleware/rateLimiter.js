import {fixedWindow} from '../algorithms/fixed-window.js';
import {algorithms} from '../algorithms/index.js';

export function rateLimiter(options){

    const {
        algorithm = 'fixed-window',
        limit,
        windowSize,
        keyGenerator = (req) => `ip:${req.ip}`, // default key generator based on IP address    
    } = options;

    const selectedAlgorithm = algorithms[algorithm];

    if(!selectedAlgorithm){
        throw new Error(`Algorithm ${algorithm} is not supported.`);
    }


    return async (req, res, next) => {

        try {
            const key = keyGenerator(req);
            const result = await selectedAlgorithm(
                key,
                limit,
                windowSize
            );

            if(!result.allowed){
                return res.status(429).json({
                    message: 'Too many requests, please try again later.',
                    ...result,
                });
            }

            next();

            
            } catch (error) {
                next(error);
        }  
    };
}