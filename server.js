var express = require("express");
var cors = require("cors");
var path = require("path");

var app = express();

app.use(function(request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});

app.use(cors());
app.use(express.json());

var publicPath = path.resolve(__dirname, "staticFiles");

app.use("/images", express.static(publicPath));

app.use("/images", function(request, response) {
    response.status(404).send("Image not found!");
});

var lessons = [
    {
        id: 1001,
        topic: "Mathematics",
        location: "Hendon",
        price: 40,
        space: 5,
        image: "images/maths.jpg",
        imageAlt: "Mathematics lesson"
    },
    {
        id: 1002,
        topic: "Computer Science",
        location: "Colindale",
        price: 55,
        space: 5,
        image: "images/computer.jpg",
        imageAlt: "Computer Science lesson"
    },
    {
        id: 1003,
        topic: "English",
        location: "Camden",
        price: 35,
        space: 5,
        image: "images/english.jpg",
        imageAlt: "English lesson"
    },
    {
        id: 1004,
        topic: "Physics",
        location: "Wembley",
        price: 45,
        space: 5,
        image: "images/physics.jpg",
        imageAlt: "Physics lesson"
    },
    {
        id: 1005,
        topic: "Chemistry",
        location: "Barnet",
        price: 50,
        space: 5,
        image: "images/chemistry.jpg",
        imageAlt: "Chemistry lesson"
    },
    {
        id: 1006,
        topic: "Art",
        location: "Finchley",
        price: 30,
        space: 5,
        image: "images/art.jpg",
        imageAlt: "Art lesson"
    },
    {
        id: 1007,
        topic: "Music",
        location: "Harrow",
        price: 60,
        space: 5,
        image: "images/music.jpg",
        imageAlt: "Music lesson"
    },
    {
        id: 1008,
        topic: "Football",
        location: "Brent Cross",
        price: 25,
        space: 5,
        image: "images/football.jpg",
        imageAlt: "Football lesson"
    },
    {
        id: 1009,
        topic: "Robotics",
        location: "Golders Green",
        price: 65,
        space: 5,
        image: "images/robotics.jpg",
        imageAlt: "Robotics lesson"
    },
    {
        id: 1010,
        topic: "French",
        location: "Edgware",
        price: 38,
        space: 5,
        image: "images/french.jpg",
        imageAlt: "French lesson"
    }
];

app.get("/lessons", function(request, response) {
    response.json(lessons);
});

app.post("/orders", function(request, response) {
    var order = request.body;

    console.log("Order received");
    console.log("Name: " + order.name);
    console.log("Phone: " + order.phone);
    console.log("Lesson IDs: " + order.lessonIDs);
    console.log("Number of spaces: " + order.spaces);

    response.json({
        message: "Order received successfully!"
    });
});

app.use(function(request, response) {
    response.status(404).send("Page not found!");
});

app.listen(3000, function() {
    console.log("App started on port 3000");
});
