const express = require("express");

const postRoutes = require("./routes/postRoutes");

const authRoutes = require("./routes/authRoutes");


const app = express();

app.use(express.json());


app.use("/posts", postRoutes);

app.use("/auth", authRoutes);


app.listen(3000, () => {
  console.log('Server running on port 3000');
});