# Smart Aggregator API

A well-structured RESTful API for a content aggregator service built with TypeScript, Express, and MongoDB. This project demonstrates backend development skills with intelligent features for content management and user interaction tracking.

## 🚀 Features

- **Article Management**: Create, retrieve, and manage articles with automatic summary generation
- **User Profiles**: Simple user management with interest tracking
- **Interaction Tracking**: Record and analyze user interactions (views, likes)
- **Pagination Support**: Efficient data retrieval with pagination
- **TypeScript**: Full type safety and modern JavaScript features
- **MongoDB Integration**: NoSQL database with Mongoose ODM

## 📋 API Endpoints

### Articles
- `POST /api/articles` - Create a new article
- `GET /api/articles` - Retrieve paginated list of articles
- `GET /api/articles/:id` - Get a single article by ID

### Users
- `POST /api/users` - Create a new user profile

### Interactions
- `POST /api/interactions` - Record user interaction with an article

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (Atlas)
- **ODM**: Mongoose
- **Package Manager**: pnpm
- **Development**: nodemon, ts-node

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd smart-aggregator
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   ```

4. **Database Setup**
   - Create a MongoDB Atlas account or use local MongoDB
   - Update the `MONGO_URI` in your `.env` file
   - Ensure your IP is whitelisted in MongoDB Atlas

## 🚦 Running the Application

### Development Mode
```bash
pnpm run dev
```

### Production Build
```bash
pnpm run build
pnpm start
```

### Available Scripts
- `pnpm run dev` - Start development server with hot reload
- `pnpm run build` - Build TypeScript to JavaScript
- `pnpm start` - Start production server
- `pnpm test` - Run tests (to be implemented)

## 📖 API Usage Examples

### Create a User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "interests": ["technology", "sports", "science"]
  }'
```

### Create an Article
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Understanding TypeScript",
    "content": "TypeScript is a powerful superset of JavaScript...",
    "author": "John Doe",
    "tags": ["programming", "typescript", "javascript"]
  }'
```

### Get Articles with Pagination
```bash
curl "http://localhost:3000/api/articles?page=1&limit=10"
```

### Record an Interaction
```bash
curl -X POST http://localhost:3000/api/interactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_OBJECT_ID",
    "articleId": "ARTICLE_OBJECT_ID",
    "interactionType": "view"
  }'
```

## 📁 Project Structure

```
smart-aggregator/
├── src/
│   ├── controllers/          # Request handlers
│   │   ├── article.controller.ts
│   │   ├── user.controller.ts
│   │   └── interaction.controller.ts
│   ├── models/              # MongoDB schemas
│   │   ├── Article.ts
│   │   ├── User.ts
│   │   └── Interaction.ts
│   ├── routes/              # API routes
│   │   ├── article.routes.ts
│   │   ├── user.routes.ts
│   │   └── interaction.routes.ts
│   ├── services/            # Business logic
│   │   └── summaryService.ts
│   ├── app.ts              # Express app configuration
│   └── server.ts           # Server entry point
├── dist/                   # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
├── .env                    # Environment variables (create this)
├── .gitignore
└── README.md
```

## 🗃️ Database Schema

### Article Schema
```typescript
{
  title: String (required)
  content: String (required)
  author: String
  summary: String (auto-generated if empty)
  tags: [String]
  createdAt: Date
  updatedAt: Date
}
```

### User Schema
```typescript
{
  username: String (required, unique)
  interests: [String]
  createdAt: Date
  updatedAt: Date
}
```

### Interaction Schema
```typescript
{
  userId: ObjectId (ref: 'User', required)
  articleId: ObjectId (ref: 'Article', required)
  interactionType: String (enum: ['view', 'like'], required)
  createdAt: Date
}
```

## 🔧 Configuration

### TypeScript Configuration
The project uses modern TypeScript with ES modules. Key configurations:
- Module: `NodeNext`
- Module Resolution: `NodeNext`
- Strict type checking enabled
- Verbatim module syntax for better compatibility

### Environment Variables
| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `MONGO_URI` | MongoDB connection string | Local MongoDB |

## 🚀 Future Enhancements

### Stretch Goals Implemented
- ✅ Basic article CRUD operations
- ✅ User management
- ✅ Interaction tracking
- ✅ Pagination support
- ✅ TypeScript integration
- ✅ MongoDB with Mongoose

### Potential Improvements
- [ ] AI-powered summary generation (OpenAI/Hugging Face integration)
- [ ] Recommendation system based on user interests and interactions
- [ ] Authentication and authorization
- [ ] Rate limiting and security middleware
- [ ] Comprehensive testing suite
- [ ] API documentation with Swagger
- [ ] Caching layer (Redis)
- [ ] Search functionality (Elasticsearch)
- [ ] Real-time notifications
- [ ] Microservices architecture

## 📊 What I Would Do Next

Given more time, I would focus on:

1. **Testing**: Implement comprehensive unit and integration tests
2. **Security**: Add authentication, input validation, and rate limiting
3. **Performance**: Implement caching and database optimization
4. **AI Integration**: Connect to OpenAI or Hugging Face for better summaries
5. **Recommendation Engine**: Build ML-based content recommendations
6. **Documentation**: Add Swagger/OpenAPI documentation
7. **Monitoring**: Implement logging, metrics, and health checks
8. **Deployment**: Add Docker containerization and CI/CD pipeline

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Built as part of a backend development assessment, demonstrating:
- RESTful API design
- TypeScript/Node.js expertise
- Database modeling and optimization
- Clean code architecture
- Documentation skills

---

**Note**: This project prioritizes clean architecture and code quality over feature completeness, demonstrating backend development best practices and the ability to integrate intelligent features.
