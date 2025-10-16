import dotenv from 'dotenv';
import express from 'express';

dotenv.config()

const app = express()
const port = 4001;

app.use(express.json());

app.listen(port,() => {
    console.log(`Server started on http://localhost:${port}`);
})

console.log("Có rồi nha")