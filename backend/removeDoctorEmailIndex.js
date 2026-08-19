require("dotenv").config();

const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/hospital_management";

async function removeIndex() {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected:", mongoose.connection.host);
    console.log("Database:", mongoose.connection.name);

    const collection = mongoose.connection.collection("doctors");

    // Show existing indexes
    const indexes = await collection.indexes();

    console.log("\nCurrent Doctor indexes:");

    indexes.forEach((index) => {
      console.log(index.name, index.key);
    });

    // Check for email_1
    const emailIndex = indexes.find(
      (index) => index.name === "email_1"
    );

    if (emailIndex) {
      console.log("\nRemoving email_1...");

      await collection.dropIndex("email_1");

      console.log("✅ email_1 removed successfully");
    } else {
      console.log("\nℹ️ email_1 was not found");
    }

    // Show indexes after deletion
    const remainingIndexes = await collection.indexes();

    console.log("\nIndexes after cleanup:");

    remainingIndexes.forEach((index) => {
      console.log(index.name, index.key);
    });

    await mongoose.disconnect();

    console.log("\n✅ Done.");
    process.exit(0);
  } catch (error) {
    console.error("\n❌ ERROR:");
    console.error(error);

    await mongoose.disconnect();
    process.exit(1);
  }
}

removeIndex();