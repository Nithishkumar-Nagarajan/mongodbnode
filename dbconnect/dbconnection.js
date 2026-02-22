const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

let db;

async function connectDB() {

    if (!db) {
        await client.connect();
        console.log("Mongo Connected");
        db = client.db("mydb"); 
    }

    return db;
}

module.exports = connectDB;