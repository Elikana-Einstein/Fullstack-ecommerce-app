import { userRouter } from "./routes/userRoute.js";
import { itemsRouter } from "./routes/productRoutes.js";
import  createTables  from "./database/schema.js";
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'
const app = express();
dotenv.config();
const port = 3000;

app.use(cors())
app.use(express.json());

app.use('/user', userRouter);
app.use('/products', itemsRouter);

//createTables();
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
