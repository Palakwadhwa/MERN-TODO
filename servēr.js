import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI) 
.then(() => console.log("Connected to MongoDB"))
.catch(() => console.log(err));

const Todo=mongoose.Schema.model("todo",new mongoose.Schema({
    text:String,
   
}));

app.get("/todos",async(req,res)=>{
    res.json(await Todo.find());
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port", process.env.PORT`);
});