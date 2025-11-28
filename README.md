# 🚀 Backend Service – MongoDB & Express API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📖 About

This project is a **RESTful API backend service** built using **Node.js, Express, and MongoDB (MERN Stack)**. The primary focus is on **persistent data management** and **object creation** within a database hosted on MongoDB Atlas.

The server logic is designed to demonstrate:

- **Secure Connection** and data modeling using **Mongoose**.
- Implementation of **POST** endpoints for creating new resources.
- The fundamental flow of data persistence from the server to the cloud database.

This is an ideal project for learning backend fundamentals, data modeling, and the API development lifecycle.

---

## 🏷️ Features Overview

### ⚙️ Data Persistence and Modeling

- **MongoDB Atlas Integration:** Handles the connection and management of the cloud database.
- **Mongoose Schemas:** Defines the structure and validates the data for all **created objects** before storage.
- **Object Creation:** Server logic is dedicated to handling **POST** requests, receiving JSON bodies, and successfully saving the new objects to the MongoDB collection.

---

### 📡 API Endpoints

The following endpoints illustrate the main functionality of the server:

| Method   | Endpoint         | Description                                                          |
| :------- | :--------------- | :------------------------------------------------------------------- |
| **POST** | `/api/items`     | **Creates a new object** in the database from the JSON request body. |
| **GET**  | `/api/items`     | Returns the complete list of created objects (for verification).     |
| **GET**  | `/api/items/:id` | Returns the details of a specific object.                            |

---

## 🔑 Configuration and Environment Variables

This project requires environment variables for security and correct operation.

1.  Create a file named **`.env`** in the project root (this file **must** be in your `.gitignore`).
2.  Add the following variables:

```env
# Connection URL to your MongoDB Atlas cluster.
MONGODB_URI="mongodb+srv://<user>:<password>@clustername.mongodb.net/database_name"

# Port on which the Express server will run.
PORT=3000
```

## 🎓 Authors

- Beatriz Hespanhol
- Kenlly Mosquera
- Andres Castellanos

