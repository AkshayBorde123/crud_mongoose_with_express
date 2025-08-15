const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(console.log("connection successfull"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allchats = [
  {
    from: "neha",
    to: "om",
    msg: "hello good morning",
    created_at: new Date(),
  },
  {
    from: "jay",
    to: "nitin",
    msg: "okk byy",
    created_at: new Date(),
  },
  {
    from: "hitesh",
    to: "ganesh",
    msg: "i am singer",
    created_at: new Date(),
  },
  {
    from: "kiran",
    to: "jay",
    msg: "hello i am dancer",
    created_at: new Date(),
  },
  {
    from: "dinesh",
    to: "prakash",
    msg: "i am it student",
    created_at: new Date(),
  },
];

Chat.insertMany(allchats)
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
