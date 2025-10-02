//External Modules
const express = require("express");
//Local Modules
const appController = require("../controller/appController");

const appRouter = express.Router();

appRouter.get("/", appController.getHome);
appRouter.get("/add-quote", appController.getAddQuote);
appRouter.get("/random-quote", appController.getRandomQuote);
appRouter.post("/add-quote", appController.postAddQuote);
appRouter.get("/edit-quote/:quoteId", appController.getEditQuote);
appRouter.post("/edit-quote/:quoteId", appController.postEditQuote);
appRouter.post("/delete-quote/:quoteId", appController.postDeleteQuote);
appRouter.get("/favourite", appController.getFavourite);
appRouter.post("/favourite", appController.postFavourite);
appRouter.post(
  "/favourite/delete/:quoteId",
  appController.postRemoveFromFavourite
);

module.exports = appRouter;
