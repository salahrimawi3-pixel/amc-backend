import express from 'express';
import pgclient from '../db.js';


const router = express.Router();

router.get("/:user_id", async (req, res) => {
  const result = await pgclient.query(
    "SELECT c.cart_item_id, c.quantity, p.product_id, p.product_name, p.price, p.image_url FROM cart_items c JOIN products p ON c.product_id = p.product_id WHERE c.user_id = $1",
    [req.params.user_id]
  );
  res.json(result.rows);
});

router.post("/", async (req, res) => {
  const { user_id, product_id, quantity } = req.body;
  const result = await pgclient.query(
    "INSERT INTO cart_items (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *",
    [user_id, product_id, quantity]
  );
  res.status(201).json(result.rows[0]);
});

router.put("/:cart_item_id", async (req, res) => {
  const { quantity } = req.body;
  const result = await pgclient.query("UPDATE cart_items SET quantity = $1 WHERE cart_item_id = $2 RETURNING *", 
  [quantity, req.params.cart_item_id]);
  result.rows.length > 0
    ? res.json(result.rows[0])
    : res.status(404).json({ message: "Cart item not found" });
});

router.delete("/:cart_item_id", async (req, res) => {
  const result =await pgclient.query("Delete from cart_items where cart_item_id = $1 RETURNING *",
    [req.params.cart_item_id]);
  result.rows.length > 0
    ? res.json({ deleted: result.rows[0] })
    : res.status(404).json({ message: "Cart item not found" }
  )
});
export default router;