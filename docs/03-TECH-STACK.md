# Technology stack

Core MERN confirmed. Supporting tools proposed. Versions are intentionally TBD until compatibility and current supported releases are verified; pin exact versions in lockfiles during setup.

| Technology | Purpose / reason | Version | Alternative / scaling |
|---|---|---|---|
| React | Component UI | TBD | Keep feature modules |
| Node.js | JavaScript runtime | Supported LTS TBD | Scale stateless instances |
| Express | REST routing and middleware | TBD | Modular routers |
| MongoDB | Document storage | TBD | Indexes and replica sets |
| Mongoose | Schema validation and queries | TBD | Native driver |
| Vite | Frontend build | TBD | Other bundlers |
| JavaScript | Shared language, beginner-readable | TBD | TypeScript if approved |
| Tailwind CSS | Responsive styling | TBD | CSS modules |
| React Router | Navigation | TBD | Native routing patterns |
| Redux Toolkit | Shared client state when needed | TBD | Context/local state |
| Fetch | HTTP requests without dependency | Browser API | Axios |
| JWT + bcrypt | Auth tokens and password hashing | TBD | Server sessions / Argon2id |
| Zod | Request validation | TBD | Joi |
| Recharts | Progress charts | TBD | Chart.js |
| Helmet / rate limiter | HTTP protections | TBD | Gateway controls |
| Pino | Structured redacted logs | TBD | Winston |
| Vitest / Supertest / Playwright | Unit, API and E2E tests | TBD | Jest / Cypress |
| Razorpay | Optional online payments | TBD | Manual records / other gateway |
| YouTube API / curated links | Exercise references | TBD | Curated library only |
| Open Food Facts | Optional food lookup | TBD | Manual entries |
| Cloudinary | Optional private uploads | TBD | Object storage |
| Vercel / Render / Atlas | Candidate hosting | TBD | Other managed hosts |
| Git / GitHub Actions | Versioning and CI | TBD | Other CI |

Monitoring: start with health endpoint, redacted logs and uptime alerts; choose provider after budget approval. No unnecessary packages, Redis, microservices or Kubernetes initially. Verify external API terms, quotas and costs before integration.
