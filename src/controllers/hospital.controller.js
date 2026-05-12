const { fetchHospitals } = require("../services/overpass.service");
const { parseHospital } = require("../services/parser.service");
const { saveHospital } = require("../services/hospital.service");

const syncHospitals = async (req, res) => {

  try {

    const state = req.params.state;

    const hospitals = await fetchHospitals(state);

    let savedCount = 0;

    for (const hospital of hospitals) {

      const parsed = parseHospital(hospital);

      // Skip if no coordinates
      if (!parsed.latitude || !parsed.longitude) {
        continue;
      }

      await saveHospital(parsed);

      savedCount++;
    }

    res.json({
      success: true,
      totalFetched: hospitals.length,
      totalSaved: savedCount
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to sync hospitals",
      error: error.message
    });
  }
};

module.exports = {
  syncHospitals
};