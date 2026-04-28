var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var connectDB = require("./db");
var User = require('./models/User');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

const testValidation = async () => {
    try {
        const newUser = new User({
            firstName: "A",
            lastName: "Doe",
            email: "invalid-email",
            age: 15,
            role: "superadmin"
        });

        await newUser.save();
    } catch (error) {
        console.error("Validation Error:");
        console.error(error.message);

        for (let field in error.errors) {
            console.error(`${field}: ${error.errors[field].message}`);
        }
    }
};
const start = async () => {
    await connectDB();
    await testValidation();
};

start();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use(function(req, res, next) {
    next(createError(404));
});

app.use((err, req, res, next) => {
    res.status(500).send("Server Error");
});

module.exports = app;