# 🚦 Distributed Rate Limiter

A production-ready **Distributed Rate Limiter** built with **Node.js**, **Express.js**, and **Redis**, implementing multiple rate-limiting algorithms to protect APIs from abuse while supporting distributed deployments.

The project demonstrates how modern backend systems enforce request limits across multiple application instances by using Redis as a centralized state store.

---

# ✨ Features

- ✅ Distributed rate limiting using Redis
- ✅ Fixed Window algorithm
- ✅ Sliding Window Log algorithm
- ✅ Token Bucket algorithm
- ✅ Reusable Express middleware
- ✅ Configurable limits and window sizes
- ✅ Custom Rate Limit HTTP headers
- ✅ Dockerized application
- ✅ Docker Compose support
- ✅ Benchmarking using Autocannon
- ✅ Modular project structure
- ✅ Production-ready architecture

---

# 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| Backend | Node.js, Express.js |
| Database | Redis |
| Containerization | Docker, Docker Compose |
| Benchmarking | Autocannon |
| Version Control | Git, GitHub |

---

# 📂 Project Structure

```text
distributed-rate-limiter
│
├── benchmarks/
│   └── README.md
│
├── src/
│   ├── algorithms/
│   │     ├── fixed-window.js
│   │     ├── sliding-window.js
│   │     ├── token-bucket.js
│   │     └── index.js
│   │
│   ├── config/
│   │     └── redis.js
│   │
│   ├── middleware/
│   │     └── rateLimiter.js
│   │
│   ├── app.js
│   └── server.js
│
├── docker-compose.yml
├── Dockerfile
├── package.json
└── README.md
```

---

# 🏗 Architecture

```text
                 Client
                    │
                    ▼
          Express Rate Limiter
                    │
                    ▼
          Rate Limiting Middleware
                    │
                    ▼
      ┌──────── Algorithm ────────┐
      │                           │
      │ Fixed Window              │
      │ Sliding Window Log        │
      │ Token Bucket              │
      └────────────┬──────────────┘
                   │
                   ▼
                 Redis
                   │
         Shared Across Multiple Servers
```

---

# 🚀 Implemented Algorithms

## 1. Fixed Window

Stores a request counter using a Redis String.

### Redis Operations

- INCR
- EXPIRE
- TTL

### Advantages

- Extremely fast
- Simple implementation
- Low memory usage

### Limitations

Can allow request bursts near window boundaries.

---

## 2. Sliding Window Log

Stores every request timestamp inside a Redis Sorted Set.

### Redis Operations

- ZADD
- ZREMRANGEBYSCORE
- ZCARD
- ZRANGE

### Advantages

- Accurate rate limiting
- Eliminates boundary burst problem

### Limitations

- Higher memory usage
- Additional Redis operations

---

## 3. Token Bucket

Maintains a bucket of tokens that refill over time.

### Redis Operations

- HGETALL
- HSET
- EXPIRE

### Advantages

- Supports burst traffic
- Constant memory usage
- Smooth request handling

---

# 🌍 Why Redis?

A distributed application may run multiple server instances.

Without Redis:

```
Server A -> Counter = 5

Server B -> Counter = 2
```

Each server maintains independent counters.

With Redis:

```
Server A
       │
       ▼
     Redis
       ▲
       │
Server B
```

All servers share the same rate-limit state, enabling consistent request limiting across distributed deployments.

---

# 📊 Benchmark Results

Benchmarks were performed using **Autocannon** with:

- 100 concurrent connections
- 20-second duration
- Node.js v18
- Redis running in Docker

| Algorithm | Avg Latency | Avg Req/sec | Max Latency |
|-----------|------------:|------------:|------------:|
| Fixed Window | **5.17 ms** | **17,631** | **212 ms** |
| Sliding Window | **9.21 ms** | **10,306** | **260 ms** |
| Token Bucket | **7.04 ms** | **13,207** | **195 ms** |

---

# 📈 Benchmark Summary

- Fixed Window achieved the highest throughput due to minimal Redis operations.
- Sliding Window provided the most precise rate limiting by maintaining a rolling request window.
- Token Bucket balanced throughput and burst handling while maintaining constant memory usage.

Detailed benchmark reports are available inside the **benchmarks/** directory.

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/<your-username>/distributed-rate-limiter.git
```

```bash
cd distributed-rate-limiter
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Redis

Using Docker Compose:

```bash
docker compose up -d
```

---

## Run Application

```bash
npm start
```

Server starts on:

```
http://localhost:3000
```

---

# 🐳 Docker

Build image

```bash
docker build -t distributed-rate-limiter .
```

Run container

```bash
docker run -p 3000:3000 distributed-rate-limiter
```

---

# 🧪 API

## Test Endpoint

```
GET /test
```

Example response

```json
{
    "message":"Request Allowed"
}
```

If the limit is exceeded

```http
429 Too Many Requests
```

Example response

```json
{
    "message":"Too Many Requests"
}
```

---

# 📌 Response Headers

Successful requests include:

```
X-RateLimit-Limit
X-RateLimit-Remaining
X-RateLimit-Reset
```

These headers allow clients to monitor their current rate-limit status without modifying the response body.

---

# 🔬 Benchmarking

Run benchmarks using:

```bash
autocannon -c 100 -d 20 http://localhost:3000/test
```

---

# 💡 Future Improvements

- Redis Lua scripting for atomic operations
- Sliding Window Counter implementation
- Leaky Bucket algorithm
- API key-based rate limiting
- Prometheus metrics
- Grafana dashboards
- GitHub Actions CI/CD
- AWS EC2 deployment
- Kubernetes deployment

---

# 🎯 Key Learnings

- Distributed system design
- Redis data structures
- Rate limiting algorithms
- Express middleware architecture
- Docker containerization
- Performance benchmarking
- API protection techniques

---

# 📄 License

This project is licensed under the MIT License.