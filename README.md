"# PrimeTrade Assignment" 
"# Backend Setup"
cd backend
python -m venv env
env\Scripts\activate   # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
http://127.0.0.1:8000/

"#Frontend Setup (React + Vite)"

cd frontend
npm install
npm run dev
http://localhost:5173/

"#API Testing with Postman"

1. Register a User

http://127.0.0.1:8000/api/v1/auth/register/

{
  "username": "devikatorkade",
  "email": "devika@example.com",
  "password": "Test@123",
  "role": "user"
}

2. Get JWT Token

http://127.0.0.1:8000/api/v1/auth/token/

{
  "username": "devikatorkade",
  "password": "Test@123"
}

"# Response:"

{
  "refresh": "<refresh_token>",
  "access": "<access_token>"
}

3. Fetch Tasks

http://127.0.0.1:8000/api/v1/tasks/

Key: Authorization
Value: Bearer <your_access_token>

4. Create a Task

http://127.0.0.1:8000/api/v1/tasks/

{
  "title": "Completed Assignment",
  "description": "Finish backend and frontend  ",
  "completed": false
}

Key: Authorization
Value: Bearer <your_access_token>

"# Response:"

{
  "id": 4,
  "title": "Completed Assignment",
  "description": "Finish backend and frontend",
  "completed": false,
  "owner": "devika",
  "created_at": "2025-09-26T06:37:47.706757Z",
  "updated_at": "2025-09-26T06:37:47.706757Z"
}

5. Update a Task

http://127.0.0.1:8000/api/v1/tasks/4/

6. Delete a Task

http://127.0.0.1:8000/api/v1/tasks/4/

Key: Authorization
Value: Bearer <your_access_token>

"Postman Collection: Available under /docs folder in the repo."



