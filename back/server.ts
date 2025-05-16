import express, { Request, Response } from "express";
import connectDB from "./utils/dbConnection";
import userRoutes from "./routes/user";
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 3000;

async function dbCall(){
await connectDB();
}
dbCall();
app.use(cors())
app.use(express.json());
app.use("/api", userRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript with Express!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
