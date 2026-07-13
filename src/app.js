import express from 'express';
import {rateLimiter} from './middleware/rateLimiter.js';


const app = express();

app.use(express.json());
app.get('/test', rateLimiter({
    algorithm: 'token-bucket',
    limit: 5,
    refillRate: 0.5, // 1 token per second
}), 
(req, res) => {
    res.json({
        success: true,
        message: 'Request successful',
    });
});




export default app;