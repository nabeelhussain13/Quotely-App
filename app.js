//Core Modules
const path = require("path");
//External Modules
const express = require("express");
//Local Modules
const appRouter = require("./routes/appRouter");
const rootDir = require("./utils/pathUtil");
const errorController = require("./controller/errorController");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(rootDir, "public")));

app.use(appRouter);

app.use(errorController.get404);

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
