const express = require('express');
const Joi = require('joi');

const router = express.Router();

const bodySchema = Joi.object({
  a: Joi.number().required(),
  b: Joi.number().required(),
});

router.post('/', async (req, res) => {
  const { error, value } = bodySchema.validate(req.body, { allowUnknown: false });
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  res.json({ result: value.a + value.b });
});

module.exports = router;
