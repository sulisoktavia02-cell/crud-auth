const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';

  db.query(sql, [name, email, hashedPassword], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Email sudah digunakan atau error database'
      });
    }

    res.json({
      message: 'Registrasi berhasil'
    });
  });
};

// LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: 'Server error'
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: 'Email tidak ditemukan'
      });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Password salah'
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1h'
      }
    );

    res.json({
      message: 'Login berhasil',
      token
    });
  });
};

// GET USERS
exports.getUsers = (req, res) => {
  db.query('SELECT id, name, email FROM users', (err, results) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal mengambil data'
      });
    }

    res.json(results);
  });
};

// UPDATE USER
exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const sql = 'UPDATE users SET name=?, email=? WHERE id=?';

  db.query(sql, [name, email, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal update user'
      });
    }

    res.json({
      message: 'User berhasil diupdate'
    });
  });
};

// DELETE USER
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM users WHERE id=?', [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal hapus user'
      });
    }

    res.json({
      message: 'User berhasil dihapus'
    });
  });
};