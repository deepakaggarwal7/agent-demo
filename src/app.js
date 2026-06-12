const express = require('express');
const helloRouter = require('./routes/hello.routes');
const sumRouter = require('./routes/sum.routes');
const multiplyRouter = require('./routes/multiply.routes');

const app = express();

app.use(express.json());
app.use('/hello', helloRouter);
app.use('/sum', sumRouter);
app.use('/multiply', multiplyRouter);

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
