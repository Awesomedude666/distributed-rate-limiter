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