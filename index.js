const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";


const client = new MongoClient(url);

async function run() {
  try {
 
    await client.connect();
    console.log("Connected to MongoDB");

 
    const db = client.db("collegeDB");

    const collection = db.collection("students");

    const result = await collection.insertOne({
      name: "Rahul",
      age: 20,
      course: "BTech"
    });

    console.log("Document inserted with ID:", result.insertedId);

  } catch (error) {
    console.error(error);
  } finally {
    await client.close();
  }
}

run();