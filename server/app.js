import './config.js';
import express from 'express';
import path from 'path';
import { indexRouter } from './routes/indexRouter.js';
import { userRouter } from './routes/userRouter.js';

// Step 1: Initialize app
const app = express();

// Step 2: Configure middleware and settings
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('views', path.join(process.cwd(), 'views'));
app.set('view engine', 'ejs');

// Step 3: Set app locals using middleware BEFORE routes

app.use((req, res, next) => {
  res.locals.navLinks = [
    { href: "/", text: "Home" },
    { href: "/user/new", text: "New User" },
  ];
  next();
});

// Step 4: Declare routes
app.use('/user', userRouter);
app.use('/', indexRouter);

// Step 5: Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, err => {
    if (err) {
        console.error('Error starting server');
        return;
    }
    console.log(`Server running on port ${PORT}`);
})