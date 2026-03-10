# Immigration Advisor Booking API

This project is a simple in-memory API for managing immigration advisor (IA) availability and bookings. It allows candidates to request slots, place them on hold, confirm bookings, and view a waitlist.  

> ⚠️ **Note:** All data is stored in memory. Restarting the server will reset all bookings and waitlists. This is intended for home assignment/demo purposes. In production, a database should be used.

---

## Features

- **View availability**: Get all available booking slots, filtered by visa type, advisor, and start time.  
- **Request a booking**: Find the first available slot (or specific slot) and place it on HOLD for 10 minutes.  
- **Confirm a booking**: Confirm a pending booking within the hold period.  
- **View all bookings**: Return all bookings, optionally filtered by advisor.  
- **Waitlist**: See the current waitlist of candidates waiting for slots.

---

## Tech stack

- Node.js  
- Express  
- TypeScript  
- In-memory storage (for demo purposes)  

---

## Installation

1. Clone the repository:

```bash
git clone <repo-url>
cd <repo-folder>
```

2. Install dependencies:

```bash
npm install
```

3. Compile TypeScript (optional, for production run):

```bash
npm run build
```

---

## Running the server

### Development mode (auto-restarts, memory resets on change):

```bash
npm run dev
```

### Production mode (data remains in memory until server is stopped):

```bash
npm run start
```

Server runs on **port 4000** by default.

## API Endpoints

### 1. Get availability

**GET** `/api/availability`  

Query parameters:

- `visaType` (required) – `"A"` or `"B"`  
- `advisorId` (optional) – filter by advisor  
- `start` (optional) – ISO date string to filter slots starting from this time  

**Example:**

```http
GET /api/availability?visaType=A&amp;advisorId=ia-001&amp;start=2025-03-10T09:00:00Z
```

**Response:**

```json
[
  {
    "advisorId": "ia-001",
    "advisorName": "Sofia Andersson",
    "start": "2025-03-10T09:00:00Z",
    "end": "2025-03-10T09:30:00Z",
    "visaType": "A",
    "startMs": 1710000000000,
    "endMs": 1710000180000
  }
]
```

---

### 2. Get all bookings

**GET** `/api/bookings`  

Query parameters:

- `advisorId` (optional) – filter bookings by advisor  

**Example:**

```http
GET /api/bookings?advisorId=ia-001
```

---

### 3. Request a booking

**POST** `/api/bookings/request`  

Body parameters:

- `candidateName` (required) – Candidate name  
- `visaType` (required) – `"A"` or `"B"`  
- `advisorId` (optional) – specific advisor  
- `start` (optional) – specific slot start time (ISO string)  

**Example (any available slot):**

```json
{
  "candidateName": "John Doe",
  "visaType": "A"
}
```

**Example (specific slot):**

```json
{
  "candidateName": "John Doe",
  "visaType": "A",
  "advisorId": "ia-001",
  "start": "2025-03-10T09:00:00Z"
}
```

> The booking will be placed on **HOLD** for 10 minutes.

---

### 4. Confirm a booking

**POST** `/api/bookings/confirm`  

Body parameters:

- `bookingId` (required) – ID of the booking to confirm  

**Example:**

```json
{
  "bookingId": "f56d7ad5-acd4-405a-89c4-543edced7ab8"
}
```

> Once confirmed, the slot becomes **permanently booked**.

---

### 5. Get waitlist

**GET** `/api/bookings/waitlist`  

Returns the list of candidates currently on the waitlist.

**Example:**

```http
GET /api/bookings/waitlist
```

---

### 6. Testing with curl

Get availability:

```bash
curl -X GET "http://localhost:4000/api/availability?visaType=A"
```

Request a booking:

```bash
curl -X POST "http://localhost:4000/api/bookings/request" \
-H "Content-Type: application/json" \
-d '{"candidateName":"John Doe","visaType":"A"}'
```

Confirm a booking:

```bash
curl -X POST "http://localhost:4000/api/bookings/confirm" \
-H "Content-Type: application/json" \
-d '{"bookingId":"f56d7ad5-acd4-405a-89c4-543edced7ab8"}'
```

## Notes on Design Decisions and Limitations

This project was implemented as a small demonstration system within a limited time frame.  
In a production environment the architecture and implementation would differ in several areas.

The goal of this solution was to keep the implementation simple, readable, and easy to run locally.

### 1. In-memory storage

All advisors, availability windows, and bookings are stored in memory.

This approach was chosen to keep the system simple and self-contained without requiring a database setup.

However, in a production system:

- data would be stored in a persistent database
- multiple instances of the service could access the same data
- bookings would survive server restarts

A typical implementation would use a database such as PostgreSQL with proper indexing on:

- `advisorId`
- `startTime`
- `endTime`
- `status`

---

### 2. Expired holds remain in memory

Expired booking holds are currently not removed from the data structure.  
Instead, they are ignored during availability calculations.

This keeps the logic simple, but in a long-running system the number of expired records would continue to grow.

In a production system this could be improved by:

- periodically cleaning expired holds (background job / cron)
- removing them automatically when scanning bookings
- storing booking status and expiration in the database

---

### 3. No concurrency protection

This implementation does not protect against concurrent booking requests.

In a real system, two users could theoretically attempt to book the same slot at the same time.

Production solutions typically use:

- database transactions
- optimistic locking
- row-level locking
- unique constraints on booking time ranges

---

### 4. Simplified availability calculation

The slot generation algorithm scans advisor availability windows and existing bookings to find free slots. The current implementation prioritizes clarity and simplicity over scalability.

While efficient for small datasets, a production system with many advisors and bookings might require:

- caching
- precomputed availability
- introduce pagination

---

### 5. Minimal validation and error handling

Input validation is intentionally minimal to keep the example focused on core booking logic.

A production system would typically include:

- stricter validation
- request schema validation
- structured error responses
- logging and monitoring

---
