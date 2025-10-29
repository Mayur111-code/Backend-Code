
 # Section A: Fundamentals 


Q1. Basics Commands:-

a) Create a new database named collegeDB
=> use collageDB
b) Switch to that database
=>use CollageDB
c) Display all available databases
=>show dbs
d) Drop the current database
=>db.dropDatabase()

Q2. Explain briefly:-

a) Difference between insertOne() and insertMany()
=>insertOne() and insertMany() both are the mongo db methods but insertOne is insert the 1 database in the collaction and isertMany is insert multiple database

b) Difference between find() and findOne()
=>find() and findOne() its the used to read operetaio to perform MangoDB database find() is a show all document data and findOne() is show only 1st one data 


Q3. Write the command to view all collections inside the current database.
=>show collections()

# Section B: CRUD Operations


1️⃣ Insert Operations :-

Q1) Insert 3 student records into the collection.
=>db.students.insertMany([
  {
  _id: ObjectId(),
  name: "Isha Patil",
  age: 21,
  city: "Mumbai",
  course: "MERN Stack",
  marks: 92
},
{
  _id: ObjectId(),
  name: "Rohan Deshmukh",
  age: 23,
  city: "Nashik",
  course: "MERN Stack",
  marks: 78
},
{
  _id: ObjectId(),
  name: "Sneha Kulkarni",
  age: 22,
  city: "Aurangabad",
  course: "MERN Stack",
  marks: 88
}
])


Q2) Insert a new student record with only name, city, and course fields.
=> db.students.insertOne([{
  name:"Mayur Borse",
  age:21,
  city:"Nashik",
  course:"MERN Stack"
}])


2️⃣ Read Operations

a) Display all student records.
=>db.students.find()

b) Display only name and course of all students.
=> db.students.find({},{name:1,course:1,_id:0})

c) Find all students from "Pune".
=>db.students.find({},{city:"Pune"});

d) Find students with marks greater than 80.
=>db.students.find({marks: {$gte: 80}})


### **3️⃣ Update Operations**

a) Update `marks` of one student to `90`.
=>db.students.updateOne({marks:88},{$set:{marks:90}})  

b) Change the `city` of all students from `"Pune"` to `"Mumbai"`.
=> db.students.updateMany({city:"Pune"},{$set:{city:"Mumbai"}}) 



### **4️⃣ Delete Operations**

a) Delete one student with name `"Aarav Sharma"`.
=>db.students.deleteOne({name:"Aarav Sharma"})


b) Delete all students having marks less than `50`.
=>db.students.deleteMany({marks:{$lte:50}})


## **Section C: Query Operators**

Using the same `students` collection:

**Q1.** Find students whose marks are between **70 and 90 (inclusive)**.
=>db.students.find({
  $and: [
    { marks: { $gte: 70 } },
    { marks: { $lte: 90 } }
  ]
})

**Q2.** Find students who belong to either `"Pune"` or `"Mumbai"`.
=> db.students.find

**Q3.** Find students whose course is **not `"MERN Stack"`**.
=>

**Q4.** Retrieve students where the field `marks` exists in the document.
=>

**Q5.** Count how many students are enrolled in `"MERN Stack"`.
=>



## 🧩 **Section D:**

✅ Task 1: Create a new collection named `faculty` with fields `name`, `department`, and `experience`.
=>

✅ Task 2: Insert 2 sample faculty records.
=>

✅ Task 3: Find faculty having `experience` greater than 3 years.
=>