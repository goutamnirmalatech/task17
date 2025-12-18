const express = require("express");
const db = require("./bdConnect");

const app = express();

app.use(express.json({ type: "*/*" }));



app.post("/users", (req, res) => {


  const { id, name, mobile } = req.body;


  if (!id || !name) {
    return res.status(400).json({
      error: "id and name are required"
    });
  }

  const sql =
    "INSERT INTO users (id, name, mobile) VALUES (?, ?, ?)";

  db.query(sql, [id, name, mobile], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json(err);
    }

    res.json({
      message: "User inserted successfully",
      data: { id, name, mobile }
    });
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

app.get("/getusers", (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.put("/putusers/:id", (req, res) => {
  console.log("METHOD:", req.method);
  const { id } = req.params;
  const { name, mobile } = req.body;

  const sql =
    "UPDATE users SET name = ?, mobile = ? WHERE id = ?";

  db.query(sql, [name, mobile, id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "User not found" });

    res.json({ message: "User updated successfully" });
  });
});