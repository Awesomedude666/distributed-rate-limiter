import app from './app.js';
import redisClient from './config/redis.js';

async function startServer(){
	try {
		await redisClient.connect();
		console.log('Redis client connected');

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

	} catch (error) {
		console.error('Failed to connect Redis client', error);
		process.exit(1);
	}
}

startServer();
