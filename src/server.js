import 'dotenv/config';
import express from 'express';
import userRoutes from './routes/userRoutes.js';

const port = process.env.SERVER_PORT;

const app = express();

app.use(express.json());

// Rotas
app.use('/users', userRoutes);

app.listen(port, () => {
    console.log("servidor rodando na porta" + port);
    
})