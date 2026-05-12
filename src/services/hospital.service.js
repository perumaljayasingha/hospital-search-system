const db = require("../config/db");

const saveHospital = async (hospital) => {

  const query = `
    INSERT INTO hospitals (
      osm_id,
      name,
      address,
      state_name,
      district_name,
      area_name,
      latitude,
      longitude,
      phone,
      emergency,
      source
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

    ON DUPLICATE KEY UPDATE
      name = VALUES(name),
      address = VALUES(address),
      phone = VALUES(phone)
  `;

  await db.execute(query, [

    hospital.osm_id ?? null,
    hospital.name ?? "",
    hospital.address ?? "",
    hospital.state_name ?? "",
    hospital.district_name ?? "",
    hospital.area_name ?? "",
    hospital.latitude ?? null,
    hospital.longitude ?? null,
    hospital.phone ?? "",
    hospital.emergency ?? "unknown",
    hospital.source ?? "OpenStreetMap"

  ]);
};

module.exports = {
  saveHospital
};