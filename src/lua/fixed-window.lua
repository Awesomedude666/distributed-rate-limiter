local key = KEYS[1]
local window = tonumber(ARGV[1])

local count = redis.call("INCR", key)

if count == 1 then
    redis.call("EXPIRE", key, window)
end

local ttl = redis.call("TTL", key)

return {count, ttl}