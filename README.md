# SSE-NEW — Shree Sachiyay Enterprises Industrial Sensor Catalogue
Catalogue-only website (no prices, no cart, no payments).
- `backend/`  Java 21, Spring Boot 3.3, Spring Security (JWT), Spring Data JPA, MySQL, SMTP
- `frontend/` React 18 (Vite), React Router, Axios

## Run
1. MySQL running locally (database `sse_new` is created automatically).
2. Backend (set env vars or edit `backend/src/main/resources/application.properties`):
   ```
   export DB_USER=root DB_PASSWORD=yourpass
   export MAIL_USERNAME=youraccount@gmail.com MAIL_PASSWORD=<gmail app password>
   export COMPANY_EMAIL=sales@yourcompany.com   # official email that receives enquiries
   export JWT_SECRET=<long random string, 32+ chars>
   export ADMIN_USERNAME=admin ADMIN_PASSWORD=<strong password>
   cd backend && mvn spring-boot:run
   ```
3. Frontend: `cd frontend && npm install && npm run dev` → http://localhost:5173
4. Admin panel: http://localhost:5173/admin/login (default admin / Admin@123 — change it!)

## Before going live
- Edit `frontend/src/config.js` (company email, phone, WhatsApp number, address).
- The 16 seeded products are SAMPLE data (model numbers/specs are placeholders). Replace them in the admin panel with real products, photos and PDF datasheets.
- Products without uploaded photos show an illustrated sensor image.
- Production: `npm run build` and serve `frontend/dist` behind a proxy that forwards `/api` and `/uploads` to the backend (or set `CORS_ORIGIN`).

## API
Public: `GET /api/public/categories|products?category=&q=|products/featured|products/{id}`, `POST /api/public/inquiries`
Auth: `POST /api/auth/login`
Admin (Bearer JWT): products/categories CRUD, `POST /api/admin/upload?type=image|pdf`, `GET /api/admin/inquiries`, `PATCH /api/admin/inquiries/{id}/status`
