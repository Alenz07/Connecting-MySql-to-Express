// Import required modules
const express = require("express");
const mysql = require("mysql2"); // Not used yet, just imported

// Create an Express app
const app = express();
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "database", 
    database: "first",
    port: 3300
})
connection.connect((err)=>{
    if(err){
console.log(err)
    }
    console.log("Connection to server is successfull")
})
const createTableQuery = `
CREATE TABLE IF NOT EXISTS test_table (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50)
);
`;

connection.query(createTableQuery, (err, result) => {
  if (err) throw err;
  console.log("Table created or already exists");
});

// Middleware to parse JSON (optional for APIs)
app.use(express.json());

// Define a simple route
app.get("/", (req, res) => {
    console.log("Request received!");
    res.send("Hello, Express is working!");
});

// Start the server on port 2000
app.listen(2000, () => {
    console.log("Server is running on http://localhost:2000");
});
