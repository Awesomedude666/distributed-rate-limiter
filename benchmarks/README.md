# Benchmark Results

## Environment

- Machine: Local Development Machine
- Runtime: Node.js v18.19.0
- Redis: Docker
- Benchmark Tool: Autocannon
- Concurrent Connections: 100
- Duration: 20 seconds

---

## Fixed Window Algorithm

### Command

```bash
autocannon -c 100 -d 20 http://localhost:3000/test
```

### Results

| Metric | Value |
|--------|-------|
| Average Latency | **5.17 ms** |
| Median Latency (P50) | **4 ms** |
| 99th Percentile Latency | **16 ms** |
| Maximum Latency | **212 ms** |
| Average Throughput | **17,631 req/sec** |
| Peak Throughput | **21,327 req/sec** |
| Total Requests | **353,000+** |
| Data Transferred | **128 MB** |

### Observations

- Successfully handled over **353K requests** during the benchmark.
- Maintained an average latency of **5.17 ms** under **100 concurrent connections**.
- Sustained an average throughput of approximately **17.6K requests per second**.




## Sliding Window Benchmark

### Configuration

- Algorithm: Sliding Window Log
- Concurrent Connections: 100
- Duration: 20 seconds
- Benchmark Tool: Autocannon

### Command

```bash
autocannon -c 100 -d 20 http://localhost:3000/test
```

### Results

| Metric | Value |
|--------|-------|
| Average Latency | **9.21 ms** |
| Median Latency (P50) | **8 ms** |
| 99th Percentile Latency | **25 ms** |
| Maximum Latency | **260 ms** |
| Average Throughput | **10,306 req/sec** |
| Peak Throughput | **13,031 req/sec** |
| Total Requests | **206,000+** |
| Data Transferred | **75 MB** |

### Observations

- Successfully processed over **206K requests**.
- Average throughput of **10.3K requests/sec**.
- Higher latency than Fixed Window due to additional Redis Sorted Set operations.


## Token Bucket Benchmark

### Configuration

- Algorithm: Token Bucket
- Bucket Capacity (Limit): 1,000,000
- Refill Rate: 1,000,000 tokens/sec
- Concurrent Connections: 100
- Duration: 20 seconds
- Benchmark Tool: Autocannon

### Command

```bash
autocannon -c 100 -d 20 http://localhost:3000/test
```

### Results

| Metric | Value |
|--------|-------|
| Average Latency | **7.04 ms** |
| Median Latency (P50) | **6 ms** |
| 99th Percentile Latency | **21 ms** |
| Maximum Latency | **195 ms** |
| Average Throughput | **13,207 req/sec** |
| Peak Throughput | **16,639 req/sec** |
| Total Requests | **264,000+** |
| Data Transferred | **95.9 MB** |

### Observations

- Successfully processed over **264K requests** during the benchmark.
- Sustained an average throughput of **13.2K requests/sec**.
- Achieved lower latency than Sliding Window while supporting burst traffic.
- Maintained **O(1)** memory usage by storing only the current token count and last refill timestamp.




# Benchmark Summary

Environment

- Node.js v18
- Redis (Docker)
- Autocannon
- 100 concurrent connections
- 20 second duration

| Algorithm | Avg Latency | Avg Req/sec | Max Latency | Total Requests |
|-----------|------------:|------------:|------------:|---------------:|
| Fixed Window | 5.17 ms | 17,631 | 212 ms | 353K+ |
| Sliding Window | 9.21 ms | 10,306 | 260 ms | 206K+ |
| Token Bucket | 7.04 ms | 13,207 | 195 ms | 264K+ |

## Observations

- Fixed Window achieved the highest throughput due to minimal Redis operations.
- Sliding Window provided the most accurate rate limiting at the cost of additional latency and Redis Sorted Set operations.
- Token Bucket offered a balance between throughput and burst handling while maintaining constant memory usage.