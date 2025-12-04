// Vercel serverless entry point for the Express app
// This file is deployed as an API Route: /api
const app = require('../backend/server');

// Vercel's Node runtime can handle an Express app directly.
module.exports = app;
