const db = require("../db");

// CREATE JOB
exports.createJob = (req, res) => {
  const { title, description, company, location, salary } = req.body;

  const sql = `
    INSERT INTO jobs 
    (title, description, company, location, salary, employer_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [title, description, company, location, salary, req.userId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Job created successfully",
        jobId: result.insertId
      });
    }
  );
};

// READ ALL JOBS
exports.getJobs = (req, res) => {
  db.query("SELECT * FROM jobs", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// UPDATE JOB
exports.updateJob = (req, res) => {
  const jobId = req.params.id;
  const { title, description, company, location, salary } = req.body;

  const sql = `
    UPDATE jobs
    SET title=?, description=?, company=?, location=?, salary=?
    WHERE id=? AND employer_id=?
  `;

  db.query(
    sql,
    [title, description, company, location, salary, jobId, req.userId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res
          .status(403)
          .json({ message: "Not authorized or job not found" });
      }

      res.json({ message: "Job updated successfully" });
    }
  );
};

// DELETE JOB
exports.deleteJob = (req, res) => {
  const jobId = req.params.id;

  const sql = "DELETE FROM jobs WHERE id=? AND employer_id=?";

  db.query(sql, [jobId, req.userId], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res
        .status(403)
        .json({ message: "Not authorized or job not found" });
    }

    res.json({ message: "Job deleted successfully" });
  });
};

