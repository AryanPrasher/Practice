// Practical 11: Mongoose Schemas, Models, Validation, References & Populate
// Install: npm install mongoose
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 3 },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["student", "teacher"], default: "student" },
  age: { type: Number, min: 18 },
});

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

async function run() {
  await mongoose.connect("mongodb://127.0.0.1:27017/collegeDB");

  const user = await User.create({
    name: "Aryan",
    email: `aryan${Date.now()}@mail.com`,
    age: 21,
  });

  await Post.create({ title: "My First Post", author: user._id });

  const posts = await Post.find().populate("author", "name email role");
  console.log(posts);

  await mongoose.disconnect();
}

run().catch(console.error);
