const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud_app",
});

db.connect((err) => {
  if (err) {
    console.log("Database Connection Error:", err);
  } else {
    console.log("MySQL Connected...");
  }
});



app.post("/users", (req, res) => {
  const {
    first_name,
    last_name,
    mobile,
    email,
    description,
  } = req.body;

  const sql =
    "INSERT INTO users(first_name,last_name,mobile,email,description) VALUES(?,?,?,?,?)";

  db.query(
    sql,
    [
      first_name,
      last_name,
      mobile,
      email,
      description,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "User Added Successfully",
        });
      }
    }
  );
});


app.get("/users", (req, res) => {
  const sql =
    "SELECT * FROM users ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      res.status(500).json(err);
    } else {
      res.json(result);

    }
  });
});


app.get("/users/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM users WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json(result[0]);
      }
    }
  );
});

app.put("/users/:id", (req, res) => {
  const id = req.params.id;

  const {
    first_name,
    last_name,
    mobile,
    email,
    description,
  } = req.body;

  const sql =
    "UPDATE users SET first_name=?, last_name=?, mobile=?, email=?, description=? WHERE id=?";

  db.query(
    sql,
    [
      first_name,
      last_name,
      mobile,
      email,
      description,
      id,
    ],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "User Updated Successfully",
        });
      }
    }
  );
});



app.delete("/users/:id", (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err, result) => {
      if (err) {
        console.log(err);
        res.status(500).json(err);
      } else {
        res.json({
          message: "User Deleted Successfully",
        });
      }
    }
  );
});



app.listen(5000, () => {
  console.log(
    "Server Running On Port 5000"
  );
});