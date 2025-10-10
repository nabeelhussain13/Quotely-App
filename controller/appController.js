//Local Modules
const Favourite = require("../model/favourite");
const Quote = require("../model/quote");
const Home = require("../model/quote");

exports.getHome = (req, res, next) => {
  Home.fetchQuotes((quotes) => {
    res.render("home", {
      quotes: quotes,
      pageTitle: "Quotely",
      currentPage: "home",
    });
  });
};

exports.getAddQuote = (req, res, next) => {
  res.render("add-quote", { pageTitle: "Add Quote", currentPage: "addQuote" });
};

exports.postAddQuote = (req, res, next) => {
  const { quote, author, category } = req.body;
  const quoteObj = new Quote(quote, author, category);
  quoteObj.saveQuote();
  res.redirect("/");
};

exports.getEditQuote = (req, res, next) => {
  const quoteId = req.params.quoteId;
  Quote.findById(quoteId, (quote) => {
    if (!quote) {
      console.log("Home not found.");
      res.redirect("/");
    } else {
      res.render("edit-quote", {
        quote: quote,
        pageTitle: "Edit Quote",
        currentPage: "home",
      });
    }
  });
};

exports.postEditQuote = (req, res, next) => {
  const id = req.params.quoteId;
  const { quote, author, category } = req.body;
  const quoteObj = new Quote(quote, author, category);
  quoteObj.id = id;
  quoteObj.saveQuote();
  res.redirect("/");
};

exports.postDeleteQuote = (req, res, next) => {
  const quoteId = req.params.quoteId;

  Quote.deleteById(quoteId, (error) => {
    if (error) {
      console.error("Error while deleting quote!", error);
      return res.status(500).send("Failed to delete");
    }
    console.log("Quote deleted successfully!");
    res.redirect("/");
  });
};

exports.getRandomQuote = (req, res, next) => {
  Quote.fetchQuotes((quotes) => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    res.render("random-quote", {
      pageTitle: "Random Quote",
      currentPage: "randomQuote",
      randomQuote: randomQuote,
    });
  });
};

exports.getFavourite = (req, res, next) => {
  Favourite.getFavourites((favourites) => {
    Quote.fetchQuotes((quotes) => {
      const favouriteQuotes = quotes.filter((quote) =>
        favourites.includes(quote.id)
      );
      res.render("favourite", {
        favouriteQuotes: favouriteQuotes,
        pageTitle: "Favourite Quotes",
        currentPage: "favourite",
      });
    });
  });
};

exports.postFavourite = (req, res, next) => {
  const { id } = req.body;
  Favourite.addToFavourite(id, (error) => {
    if (error) {
      console.log("Error while making favourite: ", error);
    }
    res.redirect("/favourite");
  });
};

exports.postRemoveFromFavourite = (req, res, next) => {
  const quoteId = req.params.quoteId;
  Favourite.deleteById(quoteId, (error) => {
    if (error) {
      console.log("Error while removing from Favourite list", error);
    }
    res.redirect("/favourite");
  });
};
