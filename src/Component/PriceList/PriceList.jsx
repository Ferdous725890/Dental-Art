import React from "react";

const PriceList = () => {
  const priceData = [
    {
      category: "General Dentistry",
      items: [
        {
          name: "Consultation Fee",
          desc: "Initial dental consultation and advice",
          price: "BDT 500 / USD 5",
        },
        {
          name: "Ultrasonic Scaling",
          desc: "Deep cleaning using ultrasonic scaler",
          price: "BDT 2,500 / USD 20",
        },
        {
          name: "Dental Polishing",
          desc: "Polishing for smooth and shiny teeth",
          price: "BDT 1,000 / USD 10",
        },
      ],
    },

    {
      category: "Restorative Dentistry",
      items: [
        {
          name: "Temporary Filling (Per Tooth)",
          desc: "Short-term tooth cavity filling",
          price: "BDT 1,000 / USD 10",
        },
        {
          name: "Composite Filling (Per Tooth)",
          desc: "Tooth-colored permanent filling",
          price: "BDT 2,000 / USD 15",
        },
        {
          name: "Composite Filling Advance",
          desc: "Advanced composite restoration",
          price: "BDT 3,000 - 3,500 / USD 25 - 30",
        },
        {
          name: "Root Canal Treatment (RCT)",
          desc: "Removal of infected pulp and sealing",
          price: "BDT 6,000 / USD 50",
        },
        {
          name: "Root Canal Treatment (Wisdom)",
          desc: "RCT for wisdom tooth infection",
          price: "BDT 8,000 / USD 65",
        },
        {
          name: "Re-Root Canal Treatment (Re-RCT)",
          desc: "Retreatment of previously failed RCT",
          price: "BDT 8,000 / USD 65",
        },
        {
          name: "Single Visit RCT with Filling",
          desc: "Complete root canal in one appointment",
          price: "BDT 10,000 / USD 85",
        },
        {
          name: "Dental Crown (PFM)",
          desc: "Porcelain fused to metal crown",
          price: "BDT 6,000 / USD 50",
        },
        {
          name: "Dental Crown (Zirconia)",
          desc: "High-quality zirconia tooth crown",
          price: "BDT 15,000 / USD 125",
        },
        {
          name: "Fiber Bridge (Missing Teeth Replacement)",
          desc: "3-unit bridge for missing tooth",
          price: "BDT 25,000 / USD 205",
        },
        {
          name: "Partial Denture (Per Tooth)",
          desc: "Removable denture for few missing teeth",
          price: "BDT 5,000 / USD 40",
        },
        {
          name: "Complete Denture (Per Jaw)",
          desc: "Full jaw replacement with dentures",
          price: "BDT 25,000 / USD 210",
        },
      ],
    },

    {
      category: "Dental Implants",
      items: [
        {
          name: "Dental Implant",
          desc: "Permanent replacement with titanium implant",
          price: "BDT 60,000 - 80,000 / USD 500 - 650",
        },
      ],
    },

    {
      category: "Cosmetic Dentistry",
      items: [
        {
          name: "Direct Composite Veneers",
          desc: "Aesthetic composite covering for teeth",
          price: "BDT 5,000 / USD 40",
        },
        {
          name: "Uveneer",
          desc: "Prefabricated veneer for quick smile design",
          price: "BDT 7,000 / USD 60",
        },
        {
          name: "Blackish Gum Treatment",
          desc: "Gum depigmentation for pink gums",
          price: "BDT 10,000 / USD 85",
        },
        {
          name: "Teeth Whitening",
          desc: "Professional in-office whitening",
          price: "BDT 12,000 / USD 100",
        },
      ],
    },

    {
      category: "Orthodontic Dentistry",
      items: [
        {
          name: "Braces Treatment",
          desc: "Teeth alignment with braces",
          price: "BDT 40,000 - 70,000 / USD 350 - 600",
        },
        {
          name: "Clear Retainer (Per Jaw)",
          desc: "Transparent retainer",
          price: "BDT 12,000 / USD 100",
        },
        {
          name: "Removable Retainer (Per Jaw)",
          desc: "Custom removable appliance",
          price: "BDT 5,000 / USD 45",
        },
      ],
    },

    {
      category: "Tooth Extraction",
      items: [
        {
          name: "Tooth Extraction",
          desc: "Simple tooth removal",
          price: "BDT 1,500 / USD 12",
        },
        {
          name: "Wisdom Tooth Extraction",
          desc: "Surgical removal of wisdom teeth",
          price: "BDT 2,000 - 5,000 / USD 16 - 40",
        },
        {
          name: "Child Extraction",
          desc: "Simple extraction of primary teeth",
          price: "BDT 1,500 / USD 12",
        },
        {
          name: "Permanent Tooth Extraction",
          desc: "Removal of adult teeth",
          price: "BDT 2,000 - 5,000 / USD 16 - 40",
        },
        {
          name: "Surgical Tooth Extraction",
          desc: "Complex surgical removal",
          price: "BDT 8,000 - 12,000 / USD 65 - 100",
        },
      ],
    },
  ];

  return (

    <div>

  <div>
      <h3 className="text-center mt-10">Dental Treatment Price</h3>

      <div className="grid grid-cols-2">
        <div className="">
          <h4>✅ তেতুলিয়ায় সেরা ও সাশ্রয়ী ডেন্টাল চিকিৎসা খুঁজছেন?</h4>
          <p className="mt-2 leading-7 ">
            তেতুলিয়ার মানুষদের জন্য আমরা নিয়ে এসেছি সম্পূর্ণ স্বচ্ছ ও
            নির্ভরযোগ্য
            <strong>ডেন্টাল চিকিৎসার মূল্য তালিকা</strong>। যাতে আপনি চিকিৎসার
            খরচ আগে থেকেই বুঝে সঠিকভাবে বাজেট পরিকল্পনা করতে পারেন। আমরা
            তেতুলিয়ায় দাঁতের সব ধরনের চিকিৎসায় সাশ্রয়ী ও প্রতিযোগিতামূলক
            মূল্য প্রদান করি, যেমনঃ
          </p>

          <ul className="list-disc ml-6 mt-3 space-y-1 grid grid-cols-3">
            <li>স্কেলিং ও পলিশিং</li>
            <li>দাঁতের গর্তের ফিলিং</li>
            <li>রুট ক্যানেল চিকিৎসা</li>
            <li>ডেন্টাল ক্যাপ / ক্রাউন</li>
            <li>নতুন দাঁত লাগানো</li>
            <li>ডেন্টাল ইমপ্ল্যান্ট</li>
          </ul>

          <p className="mt-4 leading-7">
            তেতুলিয়ার আমাদের ডেন্টাল ক্লিনিকে আপনি পাবেন মানসম্মত ও আধুনিক
            ডেন্টাল সেবা, যেখানে <strong>কোনো লুকানো খরচ নেই</strong>—প্রতিটি
            চিকিৎসা দেওয়া হয় সর্বোচ্চ দক্ষতা ও যত্নের সঙ্গে।
            <br />
            <br />
            রুটিন চেকআপ থেকে শুরু করে বিশেষায়িত চিকিৎসা—সবকিছুই এখন তেতুলিয়ায়
            আরও সহজ, বাজেট–ফ্রেন্ডলি এবং বিশ্বস্ত।
          </p>
        </div>
      </div>

    
    </div>


    <div className="mt-10 px-4">
      <h3 className="text-center text-2xl font-bold">
        Dental Treatment Price List
      </h3>

      {priceData.map((cat, index) => (
        <div key={index} className="mt-8">
          <h4 className="text-xl font-semibold mb-3 text-center">
            {cat.category}
          </h4>

          {cat.items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between py-3 px-5 border rounded-md mb-3  shadow"
            >
              <div>
                <h5 className="font-semibold mb-2">{item.name}</h5>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
              <p className="font-bold text-green-700">{item.price}</p>
            </div>
          ))}
        </div>
      ))}
    </div>

    </div>


  );
};

export default PriceList;



