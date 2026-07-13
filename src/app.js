import express from 'express';
import {rateLimiter} from './middleware/rateLimiter.js';


const app = express();

app.use(express.json());
app.get('/test', rateLimiter({
    algorithm: 'sliding-window',
    limit: 1000000,
    windowSize: 60, // 60 seconds
}), 
(req, res) => {
    res.json({
        success: true,
        message: 'Request successful',
    });
});




export default app;