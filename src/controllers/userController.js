const db = require('../database/db');
const { validateUser } = require('../utils/validators');

exports.createUser = (req, res) => {
  const error = validateUser(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      error,
    });
  }

  const { name, mail, phone } = req.body;

  db.run(
    `INSERT INTO users (name, mail, phone) VALUES (?, ?, ?)`,
    [name, mail, phone],
    function (err) {
      if (err) {
        return res.status(500).json({
          success: false,
          error: 'Database error',
        });
      }

      res.status(201).json({
        success: true,
        data: {
          id: this.lastID,
          name,
          mail,
          phone,
        },
      });
    }
  );
};

exports.getUsers = (req, res) => {
  db.all(`SELECT * FROM users`, [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: 'Database error',
      });
    }

    res.json({
      success: true,
      data: rows,
    });
  });
};

exports.updateUser = (req, res) => {
  const id = req.params.id;

  const error = validateUser(req.body);

  if (error) {
    return res.status(400).json({ success: false, error });
  }

  const { name, mail, phone } = req.body;

  db.run(
    `UPDATE users SET name=?, mail=?, phone=? WHERE id=?`,
    [name, mail, phone, id],
    function (err) {
      if (err) {
        return res.status(500).json({
          success: false,
          error: 'Database error',
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          success: false,
          error: 'User not found',
        });
      }

      res.json({
        success: true,
        message: 'User updated',
      });
    }
  );
};

exports.deleteUser = (req, res) => {
  const id = req.params.id;

  db.run(`DELETE FROM users WHERE id=?`, id, function (err) {
    if (err) {
      return res.status(500).json({
        success: false,
        error: 'Database error',
      });
    }

    if (this.changes === 0) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    res.json({
      success: true,
      message: 'User deleted',
    });
  });
};
