const express = require("express");
const router = express.Router();

//router models
const { Order } = require("../models");

//routes
router.post("/new", async (req, res) => {
  try {
    const result = req.body;
    Order.create(Result);
    await Order.create(Order);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Order data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofOrder = await Order.findAll();
    res.status(200).json(listoforder);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Result data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { order, quantity} = req.body;

    const updateOrder = await Order.update(
      {
        order:order,
        quantity:quantity,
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
