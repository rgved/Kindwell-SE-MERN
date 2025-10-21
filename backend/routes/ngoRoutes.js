// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const Ngo = require('../models/Ngo.js');

// // -------- Multer Storage for file uploads ----------
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/');
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname));
//   }
// });
// const upload = multer({ storage });

// // -------- Route to register NGO ----------
// router.post('/register', upload.single('ngo-logo'), async (req, res) => {
//   try {
//     const newNgo = new Ngo({
//       name: req.body.name,
//       regNo: req.body['reg-no'],
//       contactPerson: req.body['contact-person'],
//       email: req.body.email,
//       phone: req.body.phone,
//       location: req.body.location,
//       mission: req.body.mission,
//       about: req.body['about-us'],
//       logo: req.file ? req.file.filename : null,
//     });

//     await newNgo.save();
//     res.status(201).json({ message: 'NGO registered successfully!' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Failed to register NGO' });
//   }
// });

// module.exports = router;
