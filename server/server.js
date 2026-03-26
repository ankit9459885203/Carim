const dotenv = require("dotenv");
dotenv.config();

const http = require("http");
const app = require("./app"); // in app.js we created the app and now will run  it here on server.js
const db = require("./models");
const server = http.createServer(app); 

const PORT = process.env.PORT || 5000;  

  // database_+ server start--_________________________________________________
  db.sequelize.authenticate()
    .then(() => {
      console.log("Database connected");
  
     
      //     if (process.env.NODE_ENV === "development") {
      //   db.sequelize.sync({ force: true });
      // }   // force true means it will remove all existing data and create new tables and colums as per new models.

         // if (process.env.NODE_ENV === "development") {
      //   db.sequelize.sync({ alter: true });
      // }
  
  
       if (process.env.NODE_ENV === "development") {
          db.sequelize.sync({alter: false });
       }
  // //______________________________________________________________________________________
       server.listen(PORT, () => {  
      console.log(`Server running on http://localhost:${PORT}`);
    });
    })
    .catch((err) => {
      console.error(" DB connection failed:", err);
    });