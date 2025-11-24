const express = require("express");
const router = express.Router();
const pool = require("../pool");

// Save payroll once APPROVED
router.post("/", async (req, res) => {
  console.log("📥 FRONTEND SENT:", req.body); 
  const { employees } = req.body;

  // Expecting an array
  if (!employees || !Array.isArray(employees) || employees.length === 0) {
    return res.status(400).json({ error: "No payroll data provided" });
  }

  try {
    const savePromises = employees.map((emp) =>
      pool.query(
        `INSERT INTO payroll
        (employee_name, basic_pay, holiday_pay, deductions, net_pay)
        VALUES ($1, $2, $3, $4, $5)`,
        [emp.name, emp.basic, emp.holiday, emp.deductions, emp.net]
      )
    );

    await Promise.all(savePromises);

    res.json({ message: "Payroll saved ✅" });

  } catch (err) {
  console.error("DATABASE ERROR:", err);
  res.status(500).json({ error: "Failed to save payroll" });
  }
});

module.exports = router;
