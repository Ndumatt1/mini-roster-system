# 🚀 Mini Roster System — Backend (NestJS + GraphQL + PostgreSQL)

A simplified **shift scheduling / roster management system**, built with:

- **NestJS**
- **GraphQL (Code-First)**
- **TypeORM**
- **PostgreSQL**

This backend implements the core functionality of a real-life roster system including users, shifts, assignments, open shifts, and user attendance responses.

---

## 📌 Features

### **Admin Features**

- Assign a user to a **specific shift**
- Create shifts for a date and timeslot
- Repeat a shift for multiple days (series)
- View **open shifts**
- Delete/cancel user assignments

### **User Features**

- View their assigned shifts (day/week)
- View open shifts available to pick up
- Mark _cannot attend_ with a reason

---

## 🛠️ Tech Stack

| Layer      | Technology                   |
| ---------- | ---------------------------- |
| Backend    | NestJS                       |
| API        | GraphQL (Apollo, Code-First) |
| ORM        | TypeORM                      |
| Database   | PostgreSQL                   |
| Deployment | Render.com                   |
| Language   | TypeScript                   |

---

## 🗂️ Folder Structure (Key Items)

src/
│── users/
│── shifts/
│── assignments/
│── common/
│── database/
│── main.ts

Each module contains
**resolver**, **service**, **entity**, and **DTOs**.

---

## 🧩 Entity Relationship Diagram (ERD)

> Add your Draw.io diagram here  
> Example:
> User (1) ─── (∞) Assignment (∞) ─── (1) Shift

- A **shift** can have multiple assignments
- A **user** can have multiple assignments
- Assignments store:
  - status (assigned / cannot_attend / open)
  - reason (optional)
  - FK to user and shift

---

## ⚙️ Installation & Setup

### **1 Clone the repo**

git clone https://github.com/Ndumatt1/mini-roster-system.git
cd mini-roster-system

### **2 Install dependencies**

`yarn install`

### **3 Environment Variables**

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=roster
DATABASE_PASS=rosterpass
DATABASE_NAME=rosterdb
GRAPHQL_PLAYGROUND=true
PORT=4000

### **4 Start the server**

`yarn start:dev`

### Server runs at:

`http://localhost:3000/graphql`

### Seed Data (Optional)

`yarn seed`

### 5. Start PostgreSQL

```bash
docker run -d \
  --name roster-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_DB=roster \
  -p 5432:5432 \
  postgres
```

GraphQL playground: `http://localhost:3000/graphql`

---

## GraphQL Examples

Attached is a published postman collection https://documenter.getpostman.com/view/35598695/2sB3dK1svE

Seed includes:

- 3 users
- 5 example shifts
- 2 open shifts
- 2 assignments

---

## Deploy to Render

1. Push repo to GitHub
2. Create a Web Service on Render
3. Add environment variables
4. Add PostgreSQL database on Render
5. Deploy

GraphQL playground is auto-enabled in production.

---

## Testing with Postman

1. Create a POST request
2. URL: `http://localhost:3000/graphql`
3. Select **GraphQL Body**
4. Paste queries/mutations
5. Save requests as a collection
