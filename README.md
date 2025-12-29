# Library System (React Frontend + Next.js Backend + Prisma)

## Structure
- `apps/backend` : Next.js API server + Prisma
- `apps/frontend`: React (Vite) web frontend

## 1) Backend Setup

```bash
cd apps/backend
cp .env.example .env
# Edit DATABASE_URL and JWT_SECRET

npm install
npx prisma migrate dev --name init
npm run dev
```

Backend runs at: `http://localhost:3001`
Test: `http://localhost:3001/api/health`

## 2) Frontend Setup

```bash
cd apps/frontend
cp .env.example .env
# Edit VITE_API_BASE_URL if needed

npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

## Notes
- Creating/Updating/Deleting books requires login (JWT)
- Add Book page is protected
