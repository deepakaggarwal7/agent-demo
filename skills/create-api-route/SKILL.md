# Skill: Create API Route

## When to use
When the user asks to add a new REST endpoint.

## Steps
1. Create a new file in `src/routes/<resource>.routes.js`
2. Define the router using Express Router
3. Add input validation using Joi
4. Add the route to `src/app.js`
5. Write a Jest test in `tests/<resource>.routes.test.js`

## Template
\```js
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
  // handler
});

module.exports = router;
\```

## Example
User says: "Add a /invoices endpoint"
→ Create src/routes/invoices.routes.js, register it in app.js, write tests
