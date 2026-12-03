
var express = require("express");
var cors = require("cors");
var path = require("path");

require("dotenv").config({ path: "./config.env" });

const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_PREFIX +
            process.env.MONGODB_USERNAME + ":" +
            encodeURIComponent(process.env.MONGODB_PASSWORD) +
            process.env.MONGODB_URL;

const client = new MongoClient(uri);

const db = client.db("BrightSteps");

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

app.get("/lessons", async function(request, response) {

    let collection = await db.collection("lessons");

    let results = await collection.find({}).toArray();

    response.send(results);

});

app.get("/search/:keyword", async function(request, response) {

    let keyword = request.params.keyword.toLowerCase();

    let collection = await db.collection("lessons");

    let lessons = await collection.find({}).toArray();

    let results = [];

    for (let i = 0; i < lessons.length; i++) {

        let lesson = lessons[i];

        if (
            lesson.topic.toLowerCase().includes(keyword) ||
            lesson.location.toLowerCase().includes(keyword) ||
            String(lesson.price).includes(keyword) ||
            String(lesson.space).includes(keyword)
        ) {
            results.push(lesson);
        }
    }

    response.send(results);

});

app.get("/teachers", async function(request, response) {

    let collection = await db.collection("teachers");

    let results = await collection.find({}).toArray();

    response.send(results);

});

app.get("/enrolment/:lessonid", async function(request, response) {

    let lessonID = Number(request.params.lessonid);

    let collection = await db.collection("orders");

    let orders = await collection.find({}).toArray();

    let enrolment = 0;

    for (let i = 0; i < orders.length; i++) {

        for (let j = 0; j < orders[i].lessonIDs.length; j++) {

            if (orders[i].lessonIDs[j] === lessonID) {
                enrolment++;
            }

        }

    }

    response.json({
        lessonID: lessonID,
        enrolment: enrolment
    });

});

app.post("/orders", async function(request, response) {

    var order = request.body;

    let collection = await db.collection("orders");

    let result = await collection.insertOne(order);

    console.log("Order received");
    console.log("Name: " + order.name);
    console.log("Phone: " + order.phone);
    console.log("Lesson IDs: " + order.lessonIDs);
    console.log("Number of spaces: " + order.spaces);

    console.log(result);

    response.json({
    acknowledged: result.acknowledged,
    message: "Order submitted successfully!"
});

});

app.put("/lessons/:_id", async function(request, response) {

    let collection = await db.collection("lessons");

    const query = {
        _id: new ObjectId(request.params._id)
    };

    const updates = {
        $set: request.body
    };

    let result = await collection.updateOne(query, updates);

    console.log(result);

    response.send(result);

});

app.use(function(request, response) {
    response.status(404).send("Page not found!");
});

const port = process.env.PORT || 3000;

app.listen(port, function() {
    console.log("App started on port " + port);
});