const axios = require("axios");

const fetchHospitals = async (areaName) => {

  try {

    const query = `
      [out:json][timeout:90];

      area["name"="${areaName}"]->.searchArea;

      (
        node["amenity"="hospital"](area.searchArea);
        way["amenity"="hospital"](area.searchArea);
        relation["amenity"="hospital"](area.searchArea);
      );

      out center tags;
    `;

    const response = await axios({
      method: "POST",
      url: process.env.OVERPASS_URL,
      data: query,
      headers: {
        "Content-Type": "text/plain",
        "User-Agent": "hospital-search-system"
      },
      timeout: 120000
    });

    return response.data.elements || [];

  } catch (error) {

    console.error("Overpass API Error");

    if (error.response) {
      console.error(error.response.status);
      console.error(error.response.data);
    } else {
      console.error(error.message);
    }

    throw error;
  }
};

module.exports = {
  fetchHospitals
};