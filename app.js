const express = require("express");
const app = express();

const CookieParser = require("cookie-parser");
const path = require("path");

const db = require("./config/mongoose-connect");
const userRouter = require("./routes/UserRouter");
const ownerRouter = require("./routes/ownerRouter");
const productRouter = require("./routes/ProductRouter");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(CookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

app.use("/owners", ownerRouter);
app.use("/users", userRouter);
app.use("/products", productRouter);

app.listen(3000);
