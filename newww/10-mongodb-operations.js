// Practical 10: MongoDB CRUD, Queries, Aggregation, Indexing & Modeling
// Run in mongosh or MongoDB Compass Shell
use collegeDB;

// 1. CRUD
db.students.insertOne({ name: "Aryan", course: "BCA", marks: 88, address: { city: "Delhi" } });
db.students.insertMany([
  { name: "Riya", course: "MCA", marks: 92 },
  { name: "Kabir", course: "BCA", marks: 74 }
]);
db.students.find();
db.students.updateOne({ name: "Aryan" }, { $set: { marks: 90 } });
db.students.deleteOne({ name: "Kabir" });

// 2. Queries
db.students.find({ marks: { $gte: 85 } });
db.students.find({ course: { $in: ["BCA", "MCA"] } }).sort({ marks: -1 });

// 3. Aggregation
db.students.aggregate([
  { $match: { marks: { $gte: 75 } } },
  { $group: { _id: "$course", avgMarks: { $avg: "$marks" } } },
  { $sort: { avgMarks: -1 } }
]);

// 4. Indexing
db.students.createIndex({ name: 1 });
db.students.getIndexes();

// 5. Reference modeling (vs embedded address above)
db.courses.insertOne({ _id: "CS101", title: "MERN Stack" });
db.enrollments.insertOne({ studentName: "Aryan", courseId: "CS101" });
