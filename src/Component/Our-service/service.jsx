import React, { useEffect, useState } from "react";

const Service = () => {
 const [services, setServices] = useState([]);

useEffect(() => {
fetch('/dentalServices.json')
.then((res) => res.json())
.then((data ) => setServices(data) )
.catch((err) => console.log("Error Data Loading", err))
})

  return (
    <div className="mt-15">
      <h1 className="text-center border-b">আমাদের চিকিৎসা সমূহ</h1>
      <div>
 
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 mt-5">
  {services.map((service) => (
    <div key={service.id} className="border rounded-xl p-4 text-center shadow-md">
      <img className="w-24 h-24 mx-auto object-cover rounded-lg mb-3" src={service.image} alt={service.name} />
      <h3 className="text-lg font-semibold">{service.name}</h3>
    </div>
  ))}
</div>
      </div>
    </div>
  );
};

export default Service;
