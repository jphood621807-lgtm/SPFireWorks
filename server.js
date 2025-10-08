import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ====== Middleware ======
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// ====== MongoDB Connection ======
mongoose.connect("mongodb+srv://jphood621807_db_user:stKvCux2LmEwU674@spfireworks.odrzyku.mongodb.net/?retryWrites=true&w=majority&appName=spfireworks")
//mongodb://127.0.0.1:27017/fireworksDB
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

// ====== Schema ======
const inquirySchema = new mongoose.Schema({
  name: String,
  phone: String,
  message: String,
  date: { type: Date, default: Date.now }
});

const Inquiry = mongoose.model("Inquiry", inquirySchema);

// ====== Routes ======
app.get("/", (req, res) => {
    res.render("home");
})

app.get("/contact", (req, res) => {
  res.render("index");
});

app.post("/contact", async (req, res) => {
  try {
    const newInquiry = new Inquiry(req.body);
    await newInquiry.save();
    res.render("success", { name: req.body.name });
  } catch (err) {
    res.status(500).send("Something went wrong!");
  }
});

app.get("/get", async(req, res) => {
    let queries = await Inquiry.find();
    res.send(queries);
})

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
