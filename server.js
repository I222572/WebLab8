const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

/* -------------------- Middleware -------------------- */

let requestCount = 0;

function countRequests(req, res, next) {
  requestCount++;
  next();
}

app.use(countRequests);

function validateMission(req, res, next) {
  const { missionName, crew } = req.body;

  if (!missionName || !crew) {
    return res.status(400).send("Invalid Request: Required fields missing");
  }

  next();
}

function addRequestTime(req, res, next) {
  req.requestTime = new Date();
  next();
}

/* -------------------- Task 1: Courses -------------------- */

let courses = [
 { id: 1, name: "Data Structures", seats: 30 },
 { id: 2, name: "Operating Systems", seats: 25 }
];

app.get("/courses", (req, res) => {
 res.json(courses);
});

app.get("/courses/:id", (req, res) => {

 const course = courses.find(c => c.id == req.params.id);

 if (!course) {
   return res.status(404).send("Course not found");
 }

 res.json(course);

});

app.post("/courses", (req, res) => {

 const newCourse = {
   id: req.body.id,
   name: req.body.name,
   seats: req.body.seats
 };

 courses.push(newCourse);

 res.json(newCourse);

});

app.put("/courses/:id", (req, res) => {

 const course = courses.find(c => c.id == req.params.id);

 if (!course) {
   return res.status(404).send("Course not found");
 }

 course.seats = req.body.seats;

 res.json(course);

});

app.delete("/courses/:id", (req, res) => {

 const index = courses.findIndex(c => c.id == req.params.id);

 if (index === -1) {
   return res.status(404).send("Course not found");
 }

 courses.splice(index, 1);

 res.send("Course deleted");

});

/* -------------------- Task 2: Astronaut Missions -------------------- */

let astronauts = [
 { name: "Ayesha Khan", specialization: "Pilot", skillLevel: "Advanced" },
 { name: "Omar Malik", specialization: "Robotics Engineer", skillLevel: "Intermediate" }
];

let missions = [];

app.get("/astronauts", (req, res) => {
 res.json(astronauts);
});

app.post("/missions", validateMission, (req, res) => {

 const { missionName, crew } = req.body;

 for (let member of crew) {

   const astronaut = astronauts.find(a => a.name === member);

   if (!astronaut) {
     return res.status(400).send("Astronaut does not exist");
   }

   const assigned = missions.find(m => m.crew.includes(member));

   if (assigned) {
     return res.status(400).send("Astronaut already assigned to another mission");
   }
 }

 const mission = {
   missionName,
   crew
 };

 missions.push(mission);

 res.json(mission);

});

app.get("/missions/:missionName", (req, res) => {

 const mission = missions.find(m => m.missionName === req.params.missionName);

 if (!mission) {
   return res.status(404).send("Mission not found");
 }

 res.json({
   missionName: mission.missionName,
   crew: mission.crew,
   missionCapabilityScore: 90
 });

});

app.delete("/missions/:missionName", (req, res) => {

 const index = missions.findIndex(m => m.missionName === req.params.missionName);

 if (index === -1) {
   return res.status(404).send("Mission not found");
 }

 const name = missions[index].missionName;

 missions.splice(index, 1);

 res.send(`Mission "${name}" has been successfully cancelled.`);

});

/* -------------------- Task 3: Request Counter -------------------- */

app.get("/stats", (req, res) => {
 res.send(`Total API Requests: ${requestCount}`);
});

/* -------------------- Task 5: Request Time -------------------- */

app.get("/request-time", addRequestTime, (req, res) => {
 res.send(`This request was received at: ${req.requestTime}`);
});

/* -------------------- Task 6: Wildlife Rescue -------------------- */

app.post("/rescue-mission", (req, res) => {

 const { animalType, severity } = req.body;

 let outcome = "success";

 if (severity === "severe") {
   outcome = "delayed";
 }

 if (!animalType) {
   outcome = "unsuccessful";
 }

 res.json({
   message: "Rescue mission processed",
   outcome: outcome
 });

});

/* -------------------- Task 7: Library Books -------------------- */

let books = [
 { id: 1, title: "Clean Code", author: "Robert Martin" },
 { id: 2, title: "Introduction to Algorithms", author: "CLRS" }
];

app.get("/books", (req, res) => {
 res.json(books);
});

app.get("/books/:id", (req, res) => {

 const book = books.find(b => b.id == req.params.id);

 if (!book) {
   return res.status(404).send("Book not found");
 }

 res.json(book);

});

app.post("/books", (req, res) => {

 const newBook = {
   id: req.body.id,
   title: req.body.title,
   author: req.body.author
 };

 books.push(newBook);

 res.json(newBook);

});

app.put("/books/:id", (req, res) => {

 const book = books.find(b => b.id == req.params.id);

 if (!book) {
   return res.status(404).send("Book not found");
 }

 book.title = req.body.title || book.title;
 book.author = req.body.author || book.author;

 res.json(book);

});

app.delete("/books/:id", (req, res) => {

 const index = books.findIndex(b => b.id == req.params.id);

 if (index === -1) {
   return res.status(404).send("Book not found");
 }

 books.splice(index, 1);

 res.send("Book deleted");

});

/* -------------------- Start Server -------------------- */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


