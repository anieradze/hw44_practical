const mongoose = require("mongoose");

const connectToDatabase = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/shopDB");
        console.log("✅ ბაზასთან კავშირი დამყარებულია");
    } catch (error) {
        console.error("❌ კავშირის შეცდომა:", error.message);
    }
};

mongoose.connection.on("connected", () => {
    console.log("Mongoose დაუკავშირდა MongoDB-ს");
});

mongoose.connection.on("error", (err) => {
    console.error("Mongoose შეცდომა:", err.message);
});

mongoose.connection.on("disconnected", () => {
    console.log("Mongoose კავშირი გაწყდა");
});

module.exports = connectToDatabase;