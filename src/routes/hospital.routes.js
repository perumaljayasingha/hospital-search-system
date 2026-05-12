const express = require("express");

const {
  syncHospitals
} = require("../controllers/hospital.controller");

const router = express.Router();

router.get("/sync/:state", syncHospitals);

module.exports = router;