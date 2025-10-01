const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const morgan = require("morgan")
// Import routes
const serviceRoutes = require("./routes/services");
const contactRoutes = require("./routes/contact");
const csrRoutes = require("./routes/csr");
const talentRoutes = require("./routes/Talent")

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use("/api/services", serviceRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/csr", csrRoutes);
app.use("/api/talent",talentRoutes)

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ message: "API is running successfully!" });
});

app.use('/',(req,res)=>{
  res.send("hey")
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Sync Database
sequelize.sync({ force: false }) // Set force: true to drop and recreate tables (use only in development)
  .then(() => {
    console.log("Database connected and synced!");
  })
  .catch(error => {
    console.error("Database sync error:", error);
  });



const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));