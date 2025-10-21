// const express = require('express');
// const mongoose = require('mongoose');
// const path = require('path');
// const multer = require('multer');
// const fs = require('fs');
// const port = 3000;

// const app = express();

// // ✅ Middleware
// app.use(express.static(path.join(__dirname, '../public')));
// app.use(express.urlencoded({ extended: true }));

// // ✅ Ensure uploads folder exists
// const uploadsPath = path.join(__dirname, '../public/uploads');
// if (!fs.existsSync(uploadsPath)) {
//   fs.mkdirSync(uploadsPath, { recursive: true });
// }

// // ✅ Multer setup
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadsPath),
//   filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
// });
// const upload = multer({ storage });

// // ✅ MongoDB connection
// mongoose.connect('mongodb://localhost:27017/ngoDB');
// const db = mongoose.connection;

// db.once('open', () => console.log("✅ MongoDB Connected Successfully!!"));
// db.on('error', err => console.error("❌ MongoDB Connection Error:", err));

// // ------------------------------
// // ✅ Counter Schema for Auto-Increment
// // ------------------------------
// const counterSchema = new mongoose.Schema({
//   _id: String,       // counter name, e.g., 'ngoId', 'userId'
//   seq: { type: Number, default: 0 }
// });
// const Counter = mongoose.model("Counter", counterSchema);

// // ------------------------------
// // ✅ NGO Schema with auto-increment ngoId
// // ------------------------------
// const ngoSchema = new mongoose.Schema({
//   ngoId: Number,       // auto-increment
//   name: String,
//   reg_no: String,
//   contact_person: String,
//   email: String,
//   phone: String,
//   location: String,
//   mission: String,
//   about_us: String,
//   logo: String
// });

// // Pre-save hook to auto-increment ngoId
// ngoSchema.pre('save', async function(next) {
//   if (!this.isNew) return next();

//   try {
//     const counter = await Counter.findByIdAndUpdate(
//       { _id: "ngoId" },
//       { $inc: { seq: 1 } },
//       { new: true, upsert: true }
//     );
//     this.ngoId = counter.seq;
//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// const NGO = mongoose.model("NGO", ngoSchema);

// // ------------------------------
// // ✅ User Schema with auto-increment userId
// // ------------------------------
// const userSchema = new mongoose.Schema({
//   userId: Number,      // auto-increment
//   name: String,
//   work: String,
//   age: Number,
//   email: String,
//   phone: String,
//   address: String,
//   profilePic: String
// });

// // Pre-save hook to auto-increment userId
// userSchema.pre('save', async function(next) {
//   if (!this.isNew) return next();

//   try {
//     const counter = await Counter.findByIdAndUpdate(
//       { _id: "userId" },
//       { $inc: { seq: 1 } },
//       { new: true, upsert: true }
//     );
//     this.userId = counter.seq;
//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// const USER = mongoose.model("USER", userSchema);

// // ------------------------------
// // ✅ Routes
// // ------------------------------

// // Serve main page
// app.get('/', (req, res) => {
//   res.sendFile(path.join(__dirname, '../public/index.html'));
// });

// // NGO registration route
// app.post('/ngo', upload.single('logo'), async (req, res) => {
//   try {
//     const { name, reg_no, contact_person, email, phone, location, mission, about_us } = req.body;
//     const logo = req.file ? req.file.filename : null;

//     const ngos = new NGO({
//       name, reg_no, contact_person, email, phone, location, mission, about_us, logo
//     });

//     await ngos.save();
//     console.log("✅ NGO Saved:", ngos);
//     res.send("✅ NGO Registered Successfully!");
//   } catch (err) {
//     console.error("❌ Error saving NGO:", err);
//     res.status(500).send("Server Error");
//   }
// });

// // User registration route
// app.post('/user', upload.single('profilePic'), async (req, res) => {
//   try {
//     const { name, work, age, email, phone, address } = req.body;
//     const profilePic = req.file ? req.file.filename : null;

//     const users = new USER({
//       name, work, age, email, phone, address, profilePic
//     });

//     await users.save();
//     console.log("✅ User Saved:", users);
//     res.send("✅ User Registered Successfully!");
//   } catch (err) {
//     console.error("❌ Error saving User:", err);
//     res.status(500).send("Server Error");
//   }
// });

// // Fetch all NGOs
// app.get('/get-ngos', async (req, res) => {
//   try {
//     const ngos = await NGO.find();
//     res.json(ngos);
//   } catch (err) {
//     console.error("❌ Error fetching NGOs:", err);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// app.get('/get-users', async (req, res) => {
//   try {
//     const users = await USER.find();
//     res.json(users);
//   } catch (err) {
//     console.error("❌ Error fetching users:", err);
//     res.status(500).json({ error: "Server Error" });
//   }
// });


// // Fetch a single NGO by ID
// app.get('/get-ngo/:id', async (req, res) => {
//   try {
//     const ngo = await NGO.findById(req.params.id);
//     if (!ngo) return res.status(404).json({ error: "NGO not found" });
//     res.json(ngo);
//   } catch (err) {
//     console.error("❌ Error fetching NGO:", err);
//     res.status(500).json({ error: "Server Error" });
//   }
// });

// // Start server
// app.listen(port, () => {
//   console.log(`🚀 Server running at http://localhost:${port}`);
// });


const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const port = 3000;

const app = express();

// ✅ Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Needed for JSON POST requests

// ✅ Ensure uploads folder exists
const uploadsPath = path.join(__dirname, '../public/uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}

// ✅ Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsPath),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// ✅ MongoDB connection
mongoose.connect('mongodb://localhost:27017/ngoDB');
const db = mongoose.connection;

db.once('open', () => console.log("✅ MongoDB Connected Successfully!!"));
db.on('error', err => console.error("❌ MongoDB Connection Error:", err));

// ------------------------------
// ✅ Counter Schema for Auto-Increment
// ------------------------------
const counterSchema = new mongoose.Schema({
  _id: String,       // counter name, e.g., 'ngoId', 'userId'
  seq: { type: Number, default: 0 }
});
const Counter = mongoose.model("Counter", counterSchema);

// ------------------------------
// ✅ NGO Schema with auto-increment ngoId
// ------------------------------
const ngoSchema = new mongoose.Schema({
  ngoId: Number,       // auto-increment
  name: String,
  reg_no: String,
  contact_person: String,
  email: String,
  phone: String,
  location: String,
  mission: String,
  about_us: String,
  logo: String
});

// Pre-save hook to auto-increment ngoId
ngoSchema.pre('save', async function(next) {
  if (!this.isNew) return next();

  try {
    const counter = await Counter.findByIdAndUpdate(
      { _id: "ngoId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.ngoId = counter.seq;
    next();
  } catch (err) {
    next(err);
  }
});

const NGO = mongoose.model("NGO", ngoSchema);

// ------------------------------
// ✅ User Schema with auto-increment userId
// ------------------------------
const userSchema = new mongoose.Schema({
  userId: Number,      // auto-increment
  name: String,
  work: String,
  age: Number,
  email: String,
  phone: String,
  address: String,
  profilePic: String
});

// Pre-save hook to auto-increment userId
userSchema.pre('save', async function(next) {
  if (!this.isNew) return next();

  try {
    const counter = await Counter.findByIdAndUpdate(
      { _id: "userId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.userId = counter.seq;
    next();
  } catch (err) {
    next(err);
  }
});

const USER = mongoose.model("USER", userSchema);

// ------------------------------
// ✅ Volunteer Schema (stores full NGO data + user reference)
// ------------------------------
// ------------------------------
// ✅ Volunteer Schema (stores full NGO data + user reference)
// ------------------------------
const volunteerSchema = new mongoose.Schema({
  userId: Number, // reference to USER.userId
  ngo: {
    ngoId: Number,
    name: String,
    reg_no: String,
    contact_person: String,
    email: String,
    phone: String,
    location: String,
    mission: String,
    about_us: String,
    logo: String
  },
  volunteeredAt: { type: Date, default: Date.now }
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);



// ------------------------------
// ✅ Routes
// ------------------------------

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// NGO registration route
app.post('/ngo', upload.single('logo'), async (req, res) => {
  try {
    const { name, reg_no, contact_person, email, phone, location, mission, about_us } = req.body;
    const logo = req.file ? req.file.filename : null;

    const ngos = new NGO({
      name, reg_no, contact_person, email, phone, location, mission, about_us, logo
    });

    await ngos.save();
    console.log("✅ NGO Saved:", ngos);
    res.json({ message: "NGO registered successfully!", email });

  } catch (err) {
    console.error("❌ Error saving NGO:", err);
    res.status(500).send("Server Error");
  }
});

// User registration route
app.post('/user', upload.single('profilePic'), async (req, res) => {
  try {
    const { name, work, age, email, phone, address } = req.body;
    const profilePic = req.file ? req.file.filename : null;

    const users = new USER({
      name, work, age, email, phone, address, profilePic
    });

    await users.save();
    console.log("✅ User Saved:", users);
    res.redirect(`/fieldOfInterest.html?email=${encodeURIComponent(email)}`);
  } catch (err) {
    console.error("❌ Error saving User:", err);
    res.status(500).send("Server Error");
  }
});

// Fetch all NGOs
app.get('/get-ngos', async (req, res) => {
  try {
    const ngos = await NGO.find();
    res.json(ngos);
  } catch (err) {
    console.error("❌ Error fetching NGOs:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// Fetch all Users
app.get('/get-users', async (req, res) => {
  try {
    const users = await USER.find();
    res.json(users);
  } catch (err) {
    console.error("❌ Error fetching users:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// Fetch a single NGO by ID
app.get('/get-ngo/:id', async (req, res) => {
  try {
    const ngo = await NGO.findById(req.params.id);
    if (!ngo) return res.status(404).json({ error: "NGO not found" });
    res.json(ngo);
  } catch (err) {
    console.error("❌ Error fetching NGO:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// ------------------------------
// ✅ Volunteer Routes
// ------------------------------

// Add a volunteer record
// Add a volunteer record
app.post('/volunteer', async (req, res) => {
  try {
    const { userId, ngo } = req.body; // ngo is the full NGO object
    if (!userId || !ngo) return res.status(400).json({ error: "Missing userId or ngo data" });

    const newVolunteer = new Volunteer({
      userId,
      ngo
    });

    await newVolunteer.save();
    console.log("✅ Volunteer record saved:", newVolunteer);
    res.json({ message: "Volunteer added successfully", volunteer: newVolunteer });
  } catch (err) {
    console.error("❌ Error saving volunteer:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// ✅ Fetch all volunteers (no userId filter)
app.get('/get-volunteers', async (req, res) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    console.error("❌ Error fetching all volunteers:", err);
    res.status(500).json({ error: "Server Error" });
  }
});
// ------------------------------
// ✅ Donation Schema
// ------------------------------
// Donation model
const donationSchema = new mongoose.Schema({
  userId: Number,
  name: String,
  email: String,
  cause: String,
  amount: Number,
  date: { type: Date, default: Date.now }
});
const Donation = mongoose.model("Donation", donationSchema);

// Route to get total donations for a user

app.post('/add-donation', async (req, res) => {
  try {
    const { amount, name, email, cause } = req.body;

    // ✅ Simple validation
    if (!amount || !name || !email || !cause) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Save donation to DB
    const donation = new Donation({
      name,
      email,
      cause,
      amount: Number(amount),
    });

    await donation.save();
    console.log("✅ Donation saved:", donation);

    // ✅ Respond to frontend
    res.json({ message: "Donation recorded successfully", donation });
  } catch (err) {
    console.error("❌ Error saving donation:", err);
    res.status(500).json({ error: "Server error while saving donation" });
  }
});

app.get('/get-total-donations/:email', async (req, res) => {
  try {
    const email = req.params.email;
    const total = await Donation.aggregate([
      { $match: { email } },
      { $group: { _id: null, totalAmount: { $sum: "$amount" } } }
    ]);

    res.json({ totalAmount: total[0]?.totalAmount || 0 });
  } catch (err) {
    console.error("❌ Error fetching total donations:", err);
    res.status(500).json({ totalAmount: 0 });
  }
});




const interestSchema = new mongoose.Schema({
  userEmail: { type: String, required: true }, // link to the user
  interests: { type: [String], default: [] }   // store multiple interests
});

const INTEREST = mongoose.model("INTEREST", interestSchema);
module.exports = INTEREST;

// ------------------------
// Save or update user interests
// ------------------------
app.post('/save-interests', async (req, res) => {
  try {
    const { email, interests } = req.body;
    if (!email || !Array.isArray(interests)) {
      return res.status(400).json({ message: "Invalid data" });
    }

    // Check if user already has an entry
    let userInterests = await INTEREST.findOne({ userEmail: email });

    if (userInterests) {
      userInterests.interests = interests; // update existing
    } else {
      userInterests = new INTEREST({ userEmail: email, interests }); // create new
    }

    await userInterests.save();
    console.log("✅ Interests saved:", userInterests);
    res.json({ message: "Interests saved successfully" });
  } catch (err) {
    console.error("❌ Failed to save interests:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------
// Fetch user interests
// ------------------------
app.get('/get-user-interests/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const userInterests = await INTEREST.findOne({ userEmail: email });
    res.json(userInterests ? userInterests.interests : []);
  } catch (err) {
    console.error("❌ Error fetching interests:", err);
    res.status(500).json([]);
  }
});




//-------------------NGO Services Schema & Model-------------------------------
const ngoServiceSchema = new mongoose.Schema({
  ngoEmail: { type: String, required: true },   // link to NGO
  services: { type: [String], default: [] }     // store multiple services
});

const NGOSERVICE = mongoose.model("NGOSERVICE", ngoServiceSchema);

//-------------------Save or Update NGO Services-------------------------------
app.post('/save-ngo-services', async (req, res) => {
  try {
    const { email, services } = req.body;
    if (!email || !Array.isArray(services)) {
      return res.status(400).json({ message: "Invalid data" });
    }

    let ngoServices = await NGOSERVICE.findOne({ ngoEmail: email });

    if (ngoServices) {
      ngoServices.services = services; // update existing
    } else {
      ngoServices = new NGOSERVICE({ ngoEmail: email, services }); // create new
    }

    await ngoServices.save();
    console.log("✅ NGO services saved:", ngoServices);
    res.json({ message: "Services saved successfully" });
  } catch (err) {
    console.error("❌ Failed to save NGO services:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//-------------------Get Services for an NGO-----------------------------------
app.get('/get-ngo-services/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const ngoServices = await NGOSERVICE.findOne({ ngoEmail: email });
    res.json(ngoServices ? ngoServices.services : []); // <- must return array
  } catch (err) {
    console.error("❌ Error fetching NGO services:", err);
    res.status(500).json([]);
  }
});




// app.get('/get-users', async (req, res) => {
//   try {
//     const users = await USER.find();
//     res.json(users);
//   } catch (err) {
//     console.error("❌ Error fetching users:", err);
//     res.status(500).json({ error: "Server Error" });
//   }
// });



// ------------------------------
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
