import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
  { id: 1, name: "Mobile", price: 20000 },
  { id: 2, name: "Tablet", price: 15000 }
];

const loggerMiddleware = (req, res, next) => {
  console.log(`Middleware called: Api Info: ${req.method}${req.url}`);
  next();
};

const validateProduct = (req, res, next) => {
  const { name, price } = req.body;

  if (!name || !price) {
    return res.status(400).json({
      message: "Name and Price are required"
    });
  }

  next();
};

app.get("/products", loggerMiddleware, (req, res) => {
  res.json(products);
});

app.post("/products", loggerMiddleware, validateProduct, (req, res) => {
  const { name, price } = req.body;

  const newProduct = {
    id: products.length + 1,
    name: name,
    price: price
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Product added successfully",
    product: newProduct
  });
});

app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});