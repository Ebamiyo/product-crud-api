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
    brand,
    material,
    manufactured_country,
    expiry_date,
    weight,
    color,
    price,
    quantity,
  } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof description !== "string" ||
    typeof material !== "string" ||
    typeof manufactured_country !== "string" ||
    typeof expiry_date !== "string" ||
    Number.isNaN(Date.parse(expiry_date)) ||
    typeof weight !== "string" ||
    typeof color !== "string" ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    typeof brand !== "string" ||
    typeof quantity !== "number" ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    return res.status(400).json({
      message: "Please provide all product fields with valid values",
    });
  }

  const newProduct = {
    id: nextId++,
    name,
    description,
    brand,
    material,
    manufactured_country,
    expiry_date,
    weight,
    color,
    price,
    quantity,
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

//update a product
app.put("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const {
    name,
    description,
    brand,
    material,
    manufactured_country,
    expiry_date,
    weight,
    color,
    price,
    quantity,
  } = req.body;

  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        message: "Name must be a non-empty string",
      });
    }

    product.name = name;
  }

  if (description !== undefined) {
    if (typeof description !== "string") {
      return res.status(400).json({
        message: "Description must be a string",
      });
    }
    product.description = description;
  }

  if (brand !== undefined) {
    if (typeof brand !== "string") {
      return res.status(400).json({
        message: "Brand must be a string",
      });
    }
    product.brand = brand;
  }

  if (material !== undefined) {
    if (typeof material !== "string") {
      return res.status(400).json({
        message: "Material must be a string",
      });
    }
    product.material = material;
  }

  if (manufactured_country !== undefined) {
    if (typeof manufactured_country !== "string") {
      return res.status(400).json({
        message: "manufactured_country must be a string",
      });
    }
    product.manufactured_country = manufactured_country;
  }

  if (expiry_date !== undefined) {
    if (
      typeof expiry_date !== "string" ||
      Number.isNaN(Date.parse(expiry_date))
    ) {
      return res.status(400).json({
        message: "expiry_date must be a date",
      });
    }
    product.expiry_date = expiry_date;
  }

  if (weight !== undefined) {
    if (typeof weight !== "string") {
      return res.status(400).json({
        message: "weight must be a string",
      });
    }
    product.weight = weight;
  }

  if (color !== undefined) {
    if (typeof color !== "string") {
      return res.status(400).json({
        message: "Color must be a string",
      });
    }
    product.color = color;
  }

  if (price !== undefined) {
    if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }
    product.price = price;
  }

  if (quantity !== undefined) {
    if (
      typeof quantity !== "number" ||
      !Number.isFinite(quantity) ||
      quantity < 0
    ) {
      return res.status(400).json({
        message: "Qunatity must be a valid non-negative number",
      });
    }
    product.quantity = quantity;
  }
  res.status(200).json({
    message: "Product updated successfully",
    product,
  });
});

//delete a product
app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found",
    });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct,
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Port is running on port ${PORT}`);
});
