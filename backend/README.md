# FullStack Backend API

A complete Node.js/Express backend API for the FullStack application with authentication, user management, services, and contact form handling.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with role-based access control
- **User Management**: Complete CRUD operations for users
- **Services API**: Manage and retrieve service information
- **Contact Form**: Handle contact form submissions with email notifications
- **Email Integration**: Nodemailer for sending emails
- **Database**: MongoDB with Mongoose ODM
- **Security**: Password hashing, JWT tokens, input validation

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   - Copy `config.env.example` to `config.env`
   - Update the environment variables:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/fullstack-app
     JWT_SECRET=your-super-secret-jwt-key
     EMAIL_USER=your-email@gmail.com
     EMAIL_PASS=your-email-password
     EMAIL_SERVICE=gmail
     ```

4. **Database Setup**
   - Make sure MongoDB is running
   - The app will automatically connect to the database

5. **Seed Database (Optional)**
   ```bash
   node utils/seedData.js
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Services
- `GET /api/services` - Get all active services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin)
- `PUT /api/services/:id` - Update service (Admin)
- `DELETE /api/services/:id` - Delete service (Admin)
- `GET /api/services/category/:category` - Get services by category

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (Admin)
- `GET /api/contact/:id` - Get contact by ID (Admin)
- `PUT /api/contact/:id` - Update contact (Admin)
- `DELETE /api/contact/:id` - Delete contact (Admin)
- `GET /api/contact/stats` - Get contact statistics (Admin)

### Health Check
- `GET /api/health` - Server health check

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 📝 Example Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Inquiry",
    "message": "I would like to discuss a project."
  }'
```

### Get Services
```bash
curl -X GET http://localhost:5000/api/services
```

## 🗄️ Database Models

### User
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `role` (String, enum: ['user', 'admin'])
- `avatar` (String)
- `isActive` (Boolean)
- `lastLogin` (Date)

### Service
- `title` (String, required)
- `description` (String, required)
- `icon` (String, required)
- `color` (String, enum)
- `price` (Number)
- `isActive` (Boolean)
- `features` (Array of Strings)
- `category` (String, enum)
- `order` (Number)

### Contact
- `name` (String, required)
- `email` (String, required)
- `subject` (String, required)
- `message` (String, required)
- `status` (String, enum)
- `phone` (String)
- `company` (String)
- `source` (String, enum)

## 🔧 Configuration

### Environment Variables
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `EMAIL_USER` - Email address for sending emails
- `EMAIL_PASS` - Email password
- `EMAIL_SERVICE` - Email service provider

## 🛡️ Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Input validation and sanitization
- CORS enabled
- Error handling middleware

## 📧 Email Configuration

To enable email notifications:

1. Update the email settings in `config.env`
2. For Gmail, use an App Password instead of your regular password
3. Enable "Less secure app access" or use OAuth2

## 🚀 Deployment

### Heroku
1. Create a Heroku app
2. Add MongoDB addon
3. Set environment variables
4. Deploy the code

### Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 📊 Default Admin User

After seeding the database:
- Email: `admin@example.com`
- Password: `admin123`
- Role: `admin`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License. 