const express = require("express");

const app = express();

app.use(express.json());

let products = [];

let nextId = 1;

//create a product
app.post("/api/products", (req, res) => {
  const {
    name,
    description,
    material,
    manufactured_country,
    expiry_date,
    weight,
    color,
    price,
  } = req.body;

  if (!name || price === undefined || typeof price !== "number") {
    return res.status(400).json({
      message: "Name and a valid numeric price are required",
    });
  }
  const newProduct = {
    id: nextId++,
    name,
    description,
    material,
    manufactured_country,
    expiry_date,
    weight,
    color,
    price,
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct,
    allProducts: products,
  });
});

//get all products
app.get("/api/products", (req, res) => {
  res.status(200).json({
    count: products.length,
    products,
  });
});

//get a product by id
app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  res.status(200).json(product);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Port is running on port ${PORT}`);
});
