import React from "react";
import rootCanalTretmetn from "../../../public/image/root-canal-1.jpg";
import ReactPlayerDemo from "./RootCanelVideo";
const RootCanalTreatment = () => {
  return (
    <div>
      <div className="grid grid-cols-2 mt-10">
        <div>
        {" "}
        <h2 className="text-center mt-5 text-red-400 font-bold  ">
          দাঁতের ব্যাথা সমাধানে
 
          রুট ক্যানেল চিকিৎসা
        </h2>

<h4>রুট ক্যানেল চিকিৎসার খরচ</h4>
<p>রুট ক্যানেল চিকিৎসার খরচ: ৬‌,০০০ ৳ (প্রতি দাঁত)</p>
<p>দাঁতে বড় গর্ত, দীর্ঘস্থায়ী ক্ষয়, ভাঙা দাঁত, অসহ্য দাঁতের ব্যথা, দাঁতের সংবেদনশীলতা – এইসব ক্ষেত্রে রুট ক্যানেল চিকিৎসা করা হয়। দাঁতের মজ্জা বা পাল্প অপসারণ করে দাঁতের শিকড় পূরণ করা হয় এই প্রক্রিয়াতে।

এই চিকিৎসার জন্য সাধারনত ৩-৪ বার ক্লিনিকে আসতে হয়। দাঁতের মজ্জা বা পাল্প অপসারণ, শিকড় পরিষ্কার, কৃত্তিম ভাবে শিকড় পূরণ এবং ক্যাপ লাগানো – এই ধাপ গুলোর মাধ্যমে চিকিৎসাটি শেষ হয়।</p>
      </div>
      <div>
        <h5 className="font-bold text-center mb-5">Root Canel Process </h5>
        <img className="rounded-md" src={rootCanalTretmetn} alt="" />
      </div>
      </div>



<div>

    <h4 className="text-center mt-5">দেখুন কিভাবে রুট ক্যানেল চিকিৎসা করা হয়</h4>

<ReactPlayerDemo></ReactPlayerDemo>

</div>


    </div>
  );
};

export default RootCanalTreatment;
