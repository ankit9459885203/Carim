const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require("path");
const fileupload = require('express-fileupload')

const userRoutes = require("./routes/user");
const bookingRoutes = require("./routes/booking");
const adminRoutes = require("./routes/adminAuth");

const app = express();

// Middleware______________________________________________________________________________________________
app.use(cors()); 
app.use(fileupload());
app.use(morgan("dev"));
app.use(express.json());     // parses API JSON bodies. given by client in req.body
app.use(express.urlencoded({ extended: true })); //parses HTML coming from front end

//routes____________________________________________________________________________________________________________
app.use("/users", userRoutes);
app.use("/booking", bookingRoutes);
app.use("/admin", adminRoutes);


// express file uploader
app.use('/admin' , express.static(path.join(__dirname,'public')));




// route test ________________________________________________________________________________________________________
app.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working 🚀"
  });
});



// // 🔥 SERVE FRONTEND
// app.use(express.static(path.join(__dirname, "client/build")));

// app.use((req, res) => {
//   res.sendFile(path.join(__dirname, "client/build/index.html"));
// });


module.exports = app;  // app.js is required in server.js , because in app.js we create the app and runs it in server.js





