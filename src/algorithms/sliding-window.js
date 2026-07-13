import redisClient from '../config/redis.js';

export async function slidingWindow(key, limit, windowSize) {

    const now = Date.now();
    const windowStart = now - windowSize * 1000;

    // Remove all expired requests from the sorted set
    await redisClient.zRemRangeByScore(key, 0, windowStart);

    // Add current request timestamp to the sorted set
    await redisClient.zAdd(
        key, {
            score: now,
            value: `${now}:${Math.random()}`, // unique value to avoid duplicates
        }
    );

    // Get the count of requests in the current window
    const count = await redisClient.zCard(key);

    // set expiry for the key to avoid memory leak
    await redisClient.expire(key, windowSize);

    const oldest = await redisClient.zRange(key,
        0,0,
        {WITHSCORES: true,}
    );

    console.log(oldest);

    let resetIn = windowSize;

    if(oldest.length > 0){
        const oldestTimestamp = Number(oldest[1]);
        resetIn = Math.ceil(
            (oldestTimestamp + windowSize * 1000 - now)/1000
        );
    }

    if(count > limit){
        return {
            allowed: false,
            remaining: 0,
            totalRequests: count,
            resetIn,
        };
    }

    return {
        allowed: true,
        remaining: limit - count,
        totalRequests: count,
        resetIn,
    };
    
}

