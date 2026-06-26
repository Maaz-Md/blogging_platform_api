# This  API project Is Taken From  [roadmap.sh](https://roadmap.sh/projects/blogging-platform-api) 

Created a RESTful API with basic CRUD operations for a personal blogging platform using Express.js and MySql 

## This API supports:

- Create blog posts
- Read all posts
- Read single post by ID
- Update posts
- Delete posts
- Filter/search blog posts
- authentication 

## Installation

```bash
#  Clone the repository
git clone https://github.com/Maaz-Md/blogging_platform_api.git

#  Navigate into the project directory
cd blogging_platform_api

#  Install dependencies
npm install

# create a .env file
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=blog_db
JWT_SECRET=your_secret_key

```

## Database Setup
```bash
# Create a MySQL database:
CREATE DATABASE blog_db;

# select db;
USE blog_db;

# Create posts table;
CREATE TABLE posts (
  id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  tags JSON NOT NULL
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  user_id INT NOT NULL;
  FOREIGN KEY (user_id) REFERENCES users(id)
);

# Create users table;
  CREATE TABLE users ( 
  id INT AUTO_INCREMENT PRIMARY KEY, 
  username VARCHAR(100) NOT NULL, 
  email VARCHAR(255) NOT NULL UNIQUE, 
  password VARCHAR(255) NOT NULL 
);

```

## Running the server
```bash
npm start or node index.js 
```

## server runs on 
http://localhost:3000


## Authentication

### Register

```
http://localhost:3000/auth/register
```

### Login

```
http://localhost:3000/auth/login
```

On successful login, a JWT token is returned.

For protected routes, include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

### Public Endpoints

```
GET /posts
GET /posts/:id
```

Example:

```
http://localhost:3000/posts/5
```

### Protected Endpoints

```
POST /posts
PUT /posts/:id
DELETE /posts/:id
```

These endpoints require a valid JWT token.

## Filtering / Search

Search posts by title, content, or category using:

```
GET /posts?term=tech
```

Example:

```
http://localhost:3000/posts?term=tech
```

This performs a SQL wildcard search on the `title`, `content`, and `category` fields.

## Authorization

- Only authenticated users can create posts.
- Users can update or delete only their own posts.
- All users can view posts without authentication.

## Testing the API

You can test all endpoints using Postman or any API client.




