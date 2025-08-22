async function main() {
  try {
    await client.connect();
    console.log("✅ Connected successfully to MongoDB");

    const db = client.db("schoolDB");
    const collection = db.collection("students");

    // Insert one student
    const insertOneResult = await collection.insertOne({ name: "John Doe", age: 21 });
    console.log("Inserted document:", insertOneResult.insertedId);

    // Insert many documents
    const insertManyResult = await collection.insertMany([
      { name: "Alice", age: 22 },
      { name: "Bob", age: 23 },
      { name: "Charlie", age: 20 }
    ]);
    console.log("Inserted multiple docs:", insertManyResult.insertedCount);

    // Find students age > 21
    const filteredStudents = await collection.find({ age: { $gt: 21 } }).toArray();
    console.log("Students with age > 21:", filteredStudents);

    // Show all students
    const allStudents = await collection.find().toArray();
    console.log("All students:", allStudents);

  } finally {
    await client.close();
  }
}
