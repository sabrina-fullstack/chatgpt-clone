# Chat Clone

A ChatGPT-style web application: the user holds a continuous conversation with an AI assistant. Final project of the Full Stack Web Developer course at John Bryce.

**GitHub:** https://github.com/sabrina-fullstack/chatgpt-clone

## Features

- Continuous conversation: the full history is sent to the AI with every message, so it answers in context.
- Home page ("What's on the agenda today?") with an "Ask anything" input; user and AI messages are displayed on opposite sides.
- "Recent Chats" sidebar: lists the saved conversations and reopens any of them to continue it.
- "New chat" button to start a fresh conversation.
- About page (the project and the developer), with a main menu to navigate between Home and About.
- Every conversation and message is saved in MySQL, each message records who wrote it (user or assistant).
- The AI API key stays on the server (`.env`), never in the browser.

## Technologies

- **Frontend:** React, TypeScript, Vite, React Router
- **Backend:** Node.js, Express, TypeScript
- **Database:** MySQL
- **AI:** Google Gemini API

The choice of Gemini, Node.js/TypeScript and MySQL was approved by the instructor (Assaf).
The Backend uses Node.js, so its dependencies are listed in `package.json` (instead of `requirements.txt`).

## Database schema

![Database schema](Database/schema.png)

| Table         | Column          | Type                     | Description                    |
| ------------- | --------------- | ------------------------ | ------------------------------ |
| conversations | id              | INT, primary key         | Unique conversation id         |
| conversations | created_at      | TIMESTAMP                | Creation date                  |
| messages      | id              | INT, primary key         | Unique message id              |
| messages      | conversation_id | INT, foreign key         | The conversation it belongs to |
| messages      | role            | ENUM('user','assistant') | Who wrote the message          |
| messages      | content         | TEXT                     | The message text               |
| messages      | created_at      | TIMESTAMP                | Creation date                  |

Each conversation has a unique `id`. The `role` column tells whether a message was written by the user or by the AI. Deleting a conversation deletes its messages (`ON DELETE CASCADE`).

The `Database` folder contains:

- `schema.sql`: creates the database and the tables
- `chatgpt_clone_export.sql`: full export of the database (structure and data)
- `schema.png`: the schema above

## Run the project

### 1. Database

Open the MySQL client and run the script:

```
mysql -u root -p
source Database/schema.sql;
```

(or import `Database/chatgpt_clone_export.sql` to get the exported data too)

### 2. Backend

```
cd Backend
npm install
```

Copy `.env.example` to `.env` and fill in your values (MySQL password, Gemini API key). Then:

```
npm run dev
```

The API runs on http://localhost:4000

### 3. Frontend

```
cd Frontend
npm install
npm run dev
```

Open the address shown in the terminal.

## API routes

| Method | Route                             | Description                                     |
| ------ | --------------------------------- | ----------------------------------------------- |
| POST   | `/api/conversations`              | Create a conversation                           |
| GET    | `/api/conversations`              | List the recent conversations (id, date, title) |
| GET    | `/api/conversations/:id/messages` | Get the messages of a conversation              |
| POST   | `/api/conversations/:id/messages` | Send a message and get the AI reply             |

A Postman collection (`Chat Gpt Clone.postman_collection.json`) is included in the `Backend` folder.

## Author

Sabrina Hania, Full Stack Web Developer student at John Bryce.

- GitHub: https://github.com/sabrina-fullstack
- LinkedIn: https://www.linkedin.com/in/sabrina-hania-8a625553/
