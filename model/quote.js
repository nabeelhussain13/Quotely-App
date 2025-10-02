//Core Modules
const fs = require("fs");
const path = require("path");
//Local Modules
const rootDir = require("../utils/pathUtil");
const Favourite = require("./favourite");

const quoteDataPath = path.join(rootDir, "data", "quotes.json");

module.exports = class Quote {
  constructor(quote, author, category) {
    this.quote = quote;
    this.author = author;
    this.category = category;
  }

  saveQuote() {
    Quote.fetchQuotes((quotes) => {
      if (this.id) {
        quotes = quotes.map((quote) => {
          return quote.id === this.id ? this : quote;
        });
      } else {
        this.id = Math.random().toString(36).substring(2);
        quotes.unshift(this);
      }
      fs.writeFile(quoteDataPath, JSON.stringify(quotes), (error) => {
        if (error) throw error;
        else console.log("File writing has concluded.");
      });
    });
  }

  static fetchQuotes(callback) {
    fs.readFile(quoteDataPath, (error, data) => {
      callback(!error ? JSON.parse(data) : []);
    });
  }

  static findById(quoteId, callback) {
    Quote.fetchQuotes((quotes) => {
      const quoteFound = quotes.find((quote) => quote.id === quoteId);
      callback(quoteFound);
    });
  }

  static deleteById(id, callback) {
    Quote.fetchQuotes((quotes) => {
      quotes = quotes.filter((quote) => {
        return quote.id !== id;
      });
      fs.writeFile(quoteDataPath, JSON.stringify(quotes), (error) => {
        Favourite.deleteById(id, callback);
      });
    });
  }
};
