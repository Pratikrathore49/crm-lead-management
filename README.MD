
---

````md
# CRM Lead Management System

A full-stack CRM Lead Management System built to manage leads and related person details efficiently.  
This project is developed as an assignment to demonstrate CRUD operations, dashboard analytics, and data visualization.

---

## Features

- **Persons Management**
  - Add, update, delete, and view persons
- **Leads Management**
  - Add, update, delete, and view leads
  - Link leads to persons
- **Dashboard Overview**
  - Total persons
  - Total leads
  - Converted leads
  - Expected revenue
- **Charts & Visualizations**
  - Lead status distribution
  - Leads by source
  - Revenue overview

- **Responsive UI**
  - Built using Tailwind CSS

---

## Tech Stack

**Frontend**
- React.js (Vite)
- React Hook Form
- Tailwind CSS
- Recharts
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Project Setup

### 1. Clone Repository
```bash
git clone <'https://github.com/Pratikrathore49/crm-lead-management.git'>
cd crm-lead-management
````

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8000
MONGO_URI==mongodb://127.0.0.1:27017 
```

Start backend server:

```bash
npm run dev
```

Backend will run on:

```
http://localhost:8000
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## API Overview

### Persons APIs

* `GET /api/persons`
* `POST /api/persons`
* `PUT /api/persons/:id`
* `DELETE /api/persons/:id`

### Leads APIs

* `GET /api/leads`
* `POST /api/leads`
* `PUT /api/leads/:id`
* `DELETE /api/leads/:id`

---


## Usage Instructions

1. Start MongoDB 
2. Run backend server
3. Run frontend server
4. Open browser at `http://localhost:5173`
5. Add persons first
6. Create leads linked to persons
7. View dashboard analytics and charts

---

## Assignment Coverage

✔ CRUD operations for persons and leads
✔ Proper API structure
✔ Dashboard analytics
✔ Charts & visualizations
✔ Search and filtering
✔ Clean UI with Tailwind CSS

---

## Future Enhancements

* Authentication & authorization
* Role-based access
* Export data (CSV / PDF)
* Advanced sorting and pagination

---

## Author

**Name:** Pratik Rathore
**Email:** [jipratik49@gmail.com](mailto:jipratik49@gmail.com)

---

## License

This project is developed for educational and assignment purposes.
