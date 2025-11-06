const express = require("express");
const router = express.Router();

//router models
const { Customer
 } = require("../models");

//routes
router.post("/new", async (req, res) => {
  try {
    const player = req.body;
    Customer.create(Customer);
    await Customer.create(Customer);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Customer data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofCustomer = await Customer.findAll();
    res.status(200).json(listofCustomer);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Customer data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, } = req.body;

    const updateCustomer = await Customer.update(
      {
        name: name,
        email: email,
      },
      { where: { id: id } }
    );
  } catch (error) {
    res.status(500).send({
      message: "Data updating error.",
      error,
    });
  }
});

module.exports = router;
