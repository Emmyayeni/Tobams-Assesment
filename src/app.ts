import express from 'express';
import cors from 'cors';

// Import routes
import articleRoutes from './routes/article.routes.js';
import userRoutes from './routes/user.routes.js';
import interactionRoutes from './routes/interaction.routes.js';

const app: express.Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);
app.use('/api/interactions', interactionRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({
    message: 'Smart Aggregator API',
    version: '1.0.0',
    status: 'running'
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

export default app;
