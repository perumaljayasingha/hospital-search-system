const parseHospital = (hospital) => {

  const tags = hospital.tags || {};

  return {

    osm_id: hospital.id || null,

    name: tags.name || "Unknown Hospital",

    address:
      tags["addr:full"] ||
      tags["addr:street"] ||
      "",

    state_name:
      tags["addr:state"] ||
      "",

    district_name:
      tags["addr:district"] ||
      "",

    area_name:
      tags["addr:suburb"] ||
      tags["addr:city"] ||
      "",

    latitude:
      hospital.lat ||
      hospital.center?.lat ||
      null,

    longitude:
      hospital.lon ||
      hospital.center?.lon ||
      null,

    phone:
      tags.phone ||
      tags["contact:phone"] ||
      "",

    emergency:
      tags.emergency ||
      "unknown",

    source: "OpenStreetMap"
  };
};

module.exports = {
  parseHospital
};