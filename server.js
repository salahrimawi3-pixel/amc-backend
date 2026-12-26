import express from "express";
import pgclient from "./db.js";

const app = express();
app.use(express.json());

pgclient.connect();

app.get('/', (req, res) => {
    res.send('the api is working successfully');
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
export default app;