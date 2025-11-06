const express = require("express");
const router = express.Router();

//router models
const { Product } = require("../models");

//routes
router.post("/new", async (req, res) => {
  try {
    const product = req.body;
    Product.create(Product);
    await Product.create(Product);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Product data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofProduct = await Product.findAll();
    res.status(200).json(listofProduct);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Product data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { name,price } = req.body;

    const updateProduct = await Product.update(
      {
        name: name,
        price:price,

      },
      { where: { id: id } }
    );
  } catch (error) {
    res.status(500).send({
      message: "Data updating error",
      error,
    });
  }
});

module.exports = router;
