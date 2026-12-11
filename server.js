//Nolan Anthony G. Figueroa    
// BSIT - B1

// importing necessary modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: "SIA Figueroa Middleware Operations",
        timestamp: new Date().toISOString()
    });
 });
 
app.listen(PORT,() =>
    console.log(`Figueroa's Server is runnning in PORT $(PORT)`),
);    