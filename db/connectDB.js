const mongoose = require("mongoose");

console.log(
  "DATABASE ENV CHECK:",
  process.env.DATABASE ? "AVAILABLE" : "UNDEFINED"
);

mongoose
  .connect(process.env.DATABASE)
  .then(() => console.log("DB Connected..."))
  .catch((err) => console.log(`DB Connection Error: ${err}`));