//Core Modules
const fs = require("fs");
const path = require("path");
//Local Modules
const rootDir = require("../utils/pathUtil");

const favouriteDataPath = path.join(rootDir, "data", "favourite.json");

module.exports = class Favourite {
  static addToFavourite(id, callback) {
    Favourite.getFavourites((favouriteIds) => {
      if (favouriteIds.includes(id)) {
        callback("Quote is already marked favourite");
      } else {
        favouriteIds.push(id);
        fs.writeFile(favouriteDataPath, JSON.stringify(favouriteIds), callback);
      }
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, (error, data) => {
      callback(!error ? JSON.parse(data) : []);
    });
  }

  static deleteById(id, callback) {
    Favourite.getFavourites((favouriteIds) => {
      favouriteIds = favouriteIds.filter((favouriteId) => {
        return favouriteId !== id;
      });
      fs.writeFile(favouriteDataPath, JSON.stringify(favouriteIds), callback);
    });
  }
};
