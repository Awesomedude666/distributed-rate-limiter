import redisClient from '../config/redis.js';

export async function fixedWindow(key, limit, windowSize){
  // increment the counter
  const count = await redisClient.incr(key);

  // if this is the first request, set the expiration time
  if(count === 1){
    await redisClient.expire(key, windowSize);
  }
  // this will reset (becomes 0 again after the windowSize seconds) after the expiration time is reached

  // get remaining time for the window
  const ttl = await redisClient.ttl(key);

  // if limit exceeded
  if(count > limit){
    return {
      allowed: false,
      remaining: 0,
      totalRequests: count,
      resetIn: ttl
    };
  }

  // otherwise allow
  return {
    allowed: true,
    remaining: limit - count,
    totalRequests: count,
    resetIn: ttl
  };

}