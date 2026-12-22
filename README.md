# Supplements Store

Live demo: https://supplements-store-nu.vercel.app

A full-stack MERN e-commerce website for nutritional supplements, with a black and yellow theme, user accounts, a shopping cart, orders and an admin dashboard.

## Features

Customers
- Browse products by category: creatine, protein, pre-workout and vitamins
- Shop page with category filter, Load More / Show Less and live search
- Shopping cart with quantity controls, saved in the browser between visits
- Register, login and logout using JWT authentication
- Checkout creates an order saved in the database, and a My Orders page shows past orders
- Toast notifications and a responsive layout

Admin
- Admin dashboard to add, edit and delete products
- View all customer orders

Security
- Passwords are hashed with bcrypt
- Product prices and order totals are calculated on the server, never trusted from the browser
- Add, edit and delete product routes are protected by token and admin role checks

## Tech Stack

- Frontend: React 19, Vite, React Router, Redux Toolkit, Tailwind CSS 4, react-hot-toast
- Backend: Node.js, Express, Mongoose, JSON Web Tokens, bcryptjs
- Database: MongoDB Atlas

## Project Structure

E-Commerce Project
├── Back_End
│   ├── data/           seed data
│   ├── middleware/     auth and admin checks
│   ├── models/         User, Product, Order
│   ├── routes/         auth, products, orders
│   ├── index.js        server entry
│   └── seed.js         fills the database with products
└── Front_End
    ├── public/         product and blog images
    └── src/
        ├── components/ Navbar, Footer, CartModal
        ├── pages/      Home, Shop, Search, About, Contact, Auth, Orders, Admin
        ├── redux/      cart store
        └── routers/    routes
## Run Locally

You need Node.js and a free MongoDB Atlas cluster.

1. Backend

cd Back_End
npm install
Create a .env file inside Back_End:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
Fill the database with products (this clears existing products first), then start the server:

node seed.js
npm run dev
2. Frontend

cd Front_End
npm install
npm run dev
Open http://localhost:5173. The frontend expects the API at http://localhost:5000.

3. Create an admin

Register a normal account on the site, then open your collection users in MongoDB Atlas and change that user's role from user to admin. Log out and log in again to get a new token.

## Roadmap

- Image upload from the admin dashboard
- Online payment integration
- Order status management for the admin
- Deployment with a live demo link

## Notes

Checkout creates an order but does not process real payments. Product prices and images are sample data.