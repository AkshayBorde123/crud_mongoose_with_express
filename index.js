const express = require("express");
const app = express();
const port = 8081;
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(console.log("connection successfull"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

// ------ Index route show all chats --------
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  res.render("index.ejs", { chats });
});

// ------ new route ------------
app.get("/chats/new", (req, res) => {
  res.render("new.ejs");
});

// ---- create route -----------
app.post("/chats", (req, res) => {
  let { from, to, msg } = req.body;
  let newchat = new Chat({
    from: from,
    to: to,
    msg: msg,
    created_at: new Date(),
  });
  newchat
    .save()
    .then((result) => console.log(result))
    .catch((err) => console.log(err));
  res.redirect("/chats");
});

// ----- edit route --------
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chats = await Chat.findById(id);
  console.log(chats);
  res.render("edit.ejs", { chats });
});

// ---- update route --------
app.patch("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { msg: newMsg } = req.body;
  let updateChats = await Chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    { runValidators: true, new: true }
  );
  console.log(updateChats);
  res.redirect("/chats");
});

app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let deleteChats = await Chat.findByIdAndDelete(id);
  res.redirect("/chats");
});

app.get("/", (req, res) => {
  res.send("root is working");
});

app.listen(port, () => {
  console.log(`app is running on ${port}`);
});
