const express = require("express");

const postRoutes = require("./routes/postRoutes");


const app = express();

// middleWare to converts json to js object 
app.use(express.json());

//middleware for routing
app.use("/posts", postRoutes);


app.listen(3000, () => {
  console.log('Server running on port 3000');
});