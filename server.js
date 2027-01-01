import express from "express";
import pgclient from "./db.js";
import ProductRoutes from "./Routes/ProductRoutes.js";
import CategoryRoutes from "./Routes/CategoryRoutes.js";   
import AuthRoutes from "./Routes/AuthRoutes.js";
import CartRoutes from "./Routes/CartRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/auth", AuthRoutes);
app.use("/api/cart", CartRoutes);

app.use("/api/products", ProductRoutes);
app.use("/api/categories", CategoryRoutes);

app.get('/', (req, res) => {
    res.send('the api is working successfully');
});


pgclient.connect().then(() => {
  app.listen(3000, () => console.log(`Server running on http://localhost:3000`));
})
export default app;