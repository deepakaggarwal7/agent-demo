const express = require('express');
const Joi = require('joi');

const router = express.Router();

const querySchema = Joi.object({
  name: Joi.string().max(100),
});

const getGreeting = (hour) => {
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
};

router.get('/', async (req, res) => {
  const { error, value } = querySchema.validate(req.query);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const hour = new Date().getHours();
  const greeting = getGreeting(hour);
  const who = value.name ? `, ${value.name}` : '';

  res.json({ message: `Hello${who}, ${greeting}!` });
});

module.exports = router;
module.exports.getGreeting = getGreeting;
