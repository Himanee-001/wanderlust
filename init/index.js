const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// Connect to MongoDB
async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.error("Connection error:", err);
    });

// Initialize the database
const initDB = async () => {
    await Listing.deleteMany({});
    
    initData.data = initData.data.map((item) => ({
        ...item,
        owner: "689366438ab97b08f18351ed"
    }));

    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
};

initDB();
