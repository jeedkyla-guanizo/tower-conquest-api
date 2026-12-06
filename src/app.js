// Builds the Express app. Does NOT start listening - server.js does that.
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const env = require('./config/env');
const routes = require('./routes');
const notFound = require('./middlewares/not-found');
const errorHandler = require('./middlewares/error-handler');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yaml');
const fs = require('fs');
const path = require('path');

const app = express();

const openapiDocument = YAML.parse(
  fs.readFileSync(path.join(__dirname, 'docs/openapi.yaml'), 'utf8')
);

// Middleware runs in this order for every request.
if (env.nodeEnv !== 'test') app.use(morgan('dev'));   // 1. one log line per request
app.use(express.json()); 
app.use(cors({
  origin: env.corsOrigins,
}));                             // 2. turn the JSON body into req.body

// Hub Contract: every endpoint lives under /api/v1
app.use('/api/v1', routes);    // 3. the routes

app.get('/api/v1/openapi.json', (req, res) => res.json(openapiDocument));
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.use(notFound);                                    // 4. no route matched
app.use(errorHandler);                                // 5. something was thrown

module.exports = app;
