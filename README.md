# 🔗 URL Shortening Service – Node.js API

This is a solution to the [URL shortener project on roadmap.sh](https://roadmap.sh/projects/url-shortening-service).

A simple, lightweight URL shortening service built with **Node.js**, **Express**, and **MongoDB**. The service allows users to create and retrieve shortened URLs — with a clean and modular backend structure following the MVC pattern.

---

## 🚀 Features

- **Shorten URLs**: Generate a unique, shortened version of any valid URL.
- **Redirect to Original**: Use the short URL to get redirected to the full one.
- **Track Visits**: Basic tracking for number of times a URL has been accessed (ready for expansion).
- **REST API**: Easily testable via Postman or Thunder Client.

---

## 🧱 Project Structure

```
.
├── controllers/
│   └── url.js           # Business logic for shortening and redirecting
├── models/
│   └── url.js           # Mongoose schema for URL data
├── routes/
│   └── url.js           # API route definitions
├── index.js             # Main server entry point
├── .env                 # Environment variables (excluded from GitHub)
├── .gitignore
└── package.json
```

---

## 🧰 Tech Stack

- Node.js
- Express.js
- MongoDB + Mongoose
- shortid (for generating unique short codes)
- dotenv
- nodemon (for dev auto-reload)
- Postman / Thunder Client (for API testing)

---

## ⚙️ Prerequisites

- Node.js v14+ installed
- MongoDB Atlas account (or local MongoDB running)
- A terminal or command line tool
- Postman or Thunder Client (for testing endpoints)

---

## 📦 Setup & Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Birajadarsachin/URL-Shortening-Service.git
   cd URL-Shortening-Service
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```env
   PORT=8001
   MONGO_URL=mongodb+srv://your-username:your-password@cluster.mongodb.net/dbname
   ```

4. **Start the server**
   ```bash
   npm start
   ```

5. **Test API in Postman/Thunder Client**

---

## 📮 API Endpoints

### `POST /url`
Create a new shortened URL.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "id": "shortid123"
}
```

---

### `GET /url/:shortId`
Redirect to the original URL.

**Response:** Redirects to the full URL stored in the DB.

---

### `GET /url/:shortId/stats` *(Planned feature)*
Return the number of times the shortened URL was accessed.

---

## ✅ What's Completed

- [x] RESTful API for creating and redirecting URLs
- [x] MongoDB data storage
- [x] Unique ID generation using `shortid`
- [x] Modular structure with controllers, routes, and models
- [x] Environment variables handled securely via `.env`
- [x] GitHub repo with `.gitignore` and clean commit history

---

## 🛠️ Future Improvements

- [ ] Add full analytics (click count, timestamps, user agents)
- [ ] Add ability to update or delete URLs
- [ ] Switch to `nanoid` for better ID uniqueness/security
- [ ] Add expiration for links (optional)
- [ ] Frontend for easier user interaction

---

## 📎 Related Links

- 🧠 Project Idea: [Roadmap.sh – URL Shortener Project](https://roadmap.sh/projects/url-shortening-service)
- 📁 GitHub Repo: [URL-Shortening-Service by @Birajadarsachin](https://github.com/Birajadarsachin/URL-Shortening-Service)

---

## 🙌 Author

Made with 🧠, ☕, and some late-night debugging by [Birajadarsachin](https://github.com/Birajadarsachin)
