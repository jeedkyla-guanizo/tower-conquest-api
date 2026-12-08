
// Builds the Express app. Does NOT start listening - server.js does that.
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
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

app.set('trust proxy', 1);
const openapiDocument = YAML.parse(
  fs.readFileSync(path.join(__dirname, 'docs/openapi.yaml'), 'utf8')
);

// Middleware runs in this order for every request.
if (env.nodeEnv !== 'test') app.use(morgan('dev'));
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(express.json());
app.use(cors({
  origin: (origin, done) =>
    done(null, !origin || env.corsOrigins.includes(origin)),
}));
// Serve uploaded cover images from the uploads directory.
app.use(
  '/uploads',
  express.static(path.join(__dirname, '..', 'uploads'))
);

// Hub Contract: every API endpoint lives under /api/v1
app.use('/api/v1', routes);

app.get('/api/v1/openapi.json', (req, res) => res.json(openapiDocument));
app.use('/api/v1/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
