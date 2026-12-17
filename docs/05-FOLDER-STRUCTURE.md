# Folder structure

Proposed; application directories have not been created.

```text
project/
  AGENTS.md
  README.md
  .gitignore
  docs/
  client/
    src/
      components/   # reusable UI
      features/     # domain-specific UI and hooks
      pages/        # route screens
      routes/       # navigation and route guards
      services/     # HTTP client
      App.jsx
      main.jsx
    .env.example
  server/
    src/
      config/       # environment and database
      modules/      # auth, gyms, memberships, workouts, etc.
      middleware/   # auth, validation, errors
      integrations/ # external service adapters
      jobs/         # approved scheduled tasks
      app.js        # Express app for testing
      server.js     # startup and shutdown
    tests/
    .env.example
```

Each domain may contain routes, controller, service, model and validation files. Add layers only when useful. Keep secrets outside version control. Frontend route guards do not replace backend authorization.
