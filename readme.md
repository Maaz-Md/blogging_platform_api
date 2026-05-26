# This  API project Is Taken From  [roadmap.sh](https://roadmap.sh/projects/blogging-platform-api) 

Created a RESTful API with basic CRUD operations for a personal blogging platform using Express.js and MySql 

## This API supports:

- Create blog posts
- Read all posts
- Read single post by ID
- Update posts
- Delete posts
- Filter/search blog posts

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
);

```

## Running the server
npm start or node index.js

## server runs on 
http://localhost:3000

## endpoint to update, delete and get will be by id  http://localhost:3000/posts/:id 
example:  http://localhost:3000/posts/5

## endpoint to get all posts
http://localhost:3000/posts

## Filtering/Search
http://localhost:3000/posts?term=tech

This searches for posts where: title contains "tech" or content contains "tech" 
or category contains "tech" using SQL wildcard search.





