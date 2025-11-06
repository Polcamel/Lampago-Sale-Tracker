const express = require("express");
const router = express.Router();

//router models
const { Category } = require("../models");

//routes
router.post("/new", async (req, res) => {
  try {
    const category = req.body;
     Category.create(Category);
    await Category.create(Category);
    req.statusCode(200).send({
      message: "Successfully create",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while choosing Category data.",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofCategory = await Category.findAll();
    res.status(200).json(listofCategory);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while choosing Category data.",
      error,
    });
  }
});

router.put("/", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;

    const updateCategory = await Category.update(
      {
          name:name,
          description:description,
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
