var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ================= DATABASE =================
mongoose.connect('mongodb://localhost:27017/NNPTUD-S4');
mongoose.connection.on('connected', function () {
  console.log("✅ connected");
});

// ================= ROUTES =================
app.use('/products', require('./routes/productRoute'));
app.use('/inventory', require('./routes/inventoryRoute'));

// ================= 404 =================
app.use(function (req, res, next) {
  next(createError(404));
});

// ================= ERROR =================
app.use(function (err, req, res, next) {
  res.status(err.status || 500).json({
    message: err.message
  });
});

// ================= START =================
app.listen(3000, () => console.log(' Server running'));