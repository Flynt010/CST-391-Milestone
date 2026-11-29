import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import gamesRouter from './games/games.routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Allow requests from the Angular development server
app.use(cors({
    origin: 'http://localhost:4200'
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// GameShelf routes
app.use('/gameshelf', gamesRouter);

// Start server
app.listen(port, () => {
    console.log(`GameShelf API listening at http://localhost:${port}`);
});