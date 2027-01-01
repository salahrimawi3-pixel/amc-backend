import express from 'express';
import pgclient from '../db.js';
import adminAuth from "../middleware/adminAuth.js";


const router = express.Router();
//seeing all products
router.get('/', async (req, res) => {
    const result = await pgclient.query('SELECT * FROM products ORDER BY product_id');
    res.json(result.rows);
});
// selecting one product by id.
router.get('/:id', async (req, res) => {
   const id = req.params.id;
    const result = await pgclient.query('SELECT * FROM products WHERE product_id = $1', [id]);
  //check if product is here or no 
    result.rows.length > 0
    ? res.json(result.rows[0])
    : res.status(404).json({ message: "you are looking for a product that does not exist" });
});

//inserting a new product
router.post("/", adminAuth, async (req, res) => {
  const { category_id, product_name, description, brand,
 car_model, price, stock, image_url } = req.body;
  const result = await pgclient.query(
    `INSERT INTO products(category_id, product_name, description, brand,car_model, price, stock, image_url)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING *`,
    [category_id, product_name, description, brand, car_model, price, stock, image_url]);
  res.status(201).json(result.rows[0]);
});

//update a product
router.put("/:id", adminAuth, async (req, res) => {
  const { category_id, product_name, description, brand,
 car_model, price, stock, image_url } = req.body;
  const result = await pgclient.query(
`UPDATE products
 SET category_id = $1, product_name = $2, description = $3, brand = $4, car_model = $5, price = $6, stock = $7, image_url = $8 
    WHERE product_id = $9 RETURNING *`,
    [category_id, product_name, description, brand, car_model, price, stock, image_url, req.params.id]
  );
  result.rows.length > 0
    ? res.json(result.rows[0])
    : res.status(404).json({ message: "Product not found" });
});


//delete a product
router.delete("/:id", adminAuth, async (req, res) => {
  const result = await pgclient.query("DELETE FROM products WHERE product_id = $1 RETURNING *",
    [req.params.id]
  );

  result.rows.length > 0
    ? res.json({ deleted: result.rows[0] })
    : res.status(404).json({ message: "Product not found" });
});
export default router;