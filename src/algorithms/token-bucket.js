import redisClient from '../config/redis.js';

export async function tokenBucket(key, limit, refillRate) {
    const now = Date.now();

    const data = await redisClient.hGetAll(key);

    let tokens = data.tokens ? Number(data.tokens) : limit;
    let lastRefill = data.lastRefill ? Number(data.lastRefill) : now;
    const elapsed = (now - lastRefill) / 1000;
    tokens = Math.min(limit, tokens + elapsed * refillRate);
    lastRefill = now;
    let allowed = false;

    if(tokens >= 1){
        allowed = true;
        tokens -= 1;
    }

    await redisClient.hSet(key,{
        tokens,
        lastRefill
    });

    await redisClient.expire(
        key, Math.ceil(limit / refillRate)
    );

    return {
        allowed,
        remaining: Math.floor(tokens),
        Consumed: limit - Math.floor(tokens),
        resetIn: Math.ceil((limit - tokens)/ refillRate)
    };

}