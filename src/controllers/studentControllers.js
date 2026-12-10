const db = require("../config/db");

// GET all students 
exports.getStudents = (req, res) => { 
    const sql = "SELECT * FROM students"; 
    db.query(sql, (err, results) => { 
        if (err) 
        { 
            return res.status(500).json({ 
                message: "Database error", error: err 
            }); 
        } 
        res.json(results); 
    }); 
}; 

// GET student by ID 
exports.getStudentById = (req, res) => { 
    const { id } = req.params; 
    const sql = "SELECT * FROM students WHERE id = ?"; 
    db.query(sql, [id], (err, results) => { 
        if (err) 
        { 
            return res.status(500).json({ 
                message: "Database error"
            }); 
        }
        if (results.length === 0) 
        { 
            return res.status(404).json({ 
                message: "Student not found" 
            }); 
        } 
        res.json(results[0]);
    }); 
}; 

// CREATE student 
exports.createStudent = (req, res) => { 
    const { name, email, age, course } = req.body; 
    const sql = ` INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?) `; 
    db.query(sql, [name, email, age, course], (err, result) => {
        if (err) 
        { 
            return res.status(500).json({ 
                message: "Database error", error: err 
            }); 
        } 
        res.status(201).json({ 
            message: "Student created", id: result.insertId 
        }); 
    }); 
}; 

// UPDATE student
exports.updateStudent = (req, res) => { 
    const { id } = req.params; 
    const { name, email, age, course } = req.body; 
    const sql = ` UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ? `; 
    db.query(sql, [name, email, age, course, id], (err, result) => { 
        if (err) 
        { 
            return res.status(500).json({
                message: "Database error" 
            }); 
        } 
        if (result.affectedRows === 0) 
        { 
            return res.status(404).json({
                message: "Student not found" 
            }); 
        } 
        res.json({ message: "Student updated" }); 
    }); 
}; 
// DELETE student
exports.deleteStudent = (req, res) => { 
    const { id } = req.params; 
    const sql = "DELETE FROM students WHERE id = ?"; 
    db.query(sql, [id], (err, result) => {
        if (err) 
        { 
            return res.status(500).json({ 
                message: "Database error" 
            }); 
        } 
        if (result.affectedRows === 0) 
        { 
            return res.status(404).json({ 
                message: "Student not found" 
            }); 
        } res.json({ 
            message: "Student deleted"
        });
    });
}