import React from "react";

const ClinicHours = () => {
  const hours = [
    {
      day: "Saturday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
      active: true,
    },
    {
      day: "Sunday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
    },
    {
      day: "Monday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
    },
    {
      day: "Tuesday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
    },
    {
      day: "Wednesday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
    },
    {
      day: "Thursday",
      time1: "10:00 AM – 2:00 PM",
      time2: "04:00 PM – 09:00 PM",
    },
    {
      day: "Friday",
      closed: true,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-5">
      <h2 className="text-center text-xl font-semibold mb-5 text-pink-700">
        Clinic Hours
      </h2>

      <div className="bg-white shadow-md p-5 rounded-xl">
        {hours.map((h, i) => (
          <div
            key={i}
            className={`flex justify-between items-center px-4 py-4 border-b last:border-none rounded-lg ${
              h.active ? "bg-gradient-to-r from-blue-50 to-white" : ""
            }`}
          >
            <div>
              <p className="text-blue-600 font-semibold">{h.day}</p>
            </div>

            <div className="text-right">
              {h.closed ? (
                <span className="bg-red-100 text-red-500 px-4 py-1 rounded-lg">
                  Closed
                </span>
              ) : (
                <div className="text-gray-600">
                  <p>{h.time1}</p>
                  <p>{h.time2}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClinicHours;
