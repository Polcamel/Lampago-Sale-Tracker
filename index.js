const express = require("express");
const app = express();
const port = 3005;
const db = require(".models");

const playerRouter = required("../routes/category/");
const optionRouter = required("../routes/customer/");
const questionRouter = required("../routes/order/");
const resultRouter = required("../routes/product/");

app.use(express.json());

app.use("/api/player", categoryRouter);
pp.use("/api/option", customerRouter);
pp.use("/api/question", orderRouter);
pp.use("/api/result", productRouter);

app.get("/", (req, res) => {
  res.send("Enter");
});

db.sequelize.sync().then(() => {
  app.listen(port, () =>
    console.log(`Server Running http://localhost:${PORT}`)
  );
});
