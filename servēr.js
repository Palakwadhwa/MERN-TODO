import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";


dotenv.config();
const app = express();


app.use(cors());
app.use(express.json());


// Validate env
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;
if (!MONGO_URI) {
console.error("ERROR: MONGO_URI is not set in environment variables.");
process.exit(1);
}


// MongoDB connection
mongoose
.connect(MONGO_URI)
.then(() => console.log("Connected to MongoDB"))
.catch((err) => {
console.error("MongoDB connection error:", err);
// Exit so Railway can mark the deploy as failed rather than keep crashing in a loop
process.exit(1);
});


// Todo model
const todoSchema = new mongoose.Schema({
text: { type: String, required: true },
completed: { type: Boolean, default: false },
createdAt: { type: Date, default: Date.now },
});
const Todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);


// Routes
app.get("/", (req, res) => res.send({ status: "ok", uptime: process.uptime() }));


app.get("/todos", async (req, res) => {
try {
const todos = await Todo.find().sort({ createdAt: -1 });
res.json(todos);
} catch (err) {
console.error("Error fetching todos:", err);
res.status(500).json({ error: "Internal Server Error" });
}
});;

app.post("/todos",async(req,res)=>{
    const newTodo=new Todo.create({
        text:req.body.text,
    });
    res.json(newTodo);
});

app.delete("/todos/:id",async(req,res)=>{
    await Todo.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"});
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});