import React from "react";
import orThodontics from "../../../public/image/orthodontics.jpg";
import OrthodonticsVideo from "./orthodonticsVideo";
const Orthodontics = () => {
  return (
    <div>
      <div className="grid grid-cols-2">
        <div>
          <h4>আঁকাবাঁকা ও উচু নিচু দাঁতের ব্রেসেস চিকিৎসা</h4>

          <div>
            <h4> ব্রেসেস চিকিৎসার খরচ</h4>
            <p>
              ব্রেসেস চিকিৎসার খরচ নির্ভর করে ব্রেসেসের ধরণ, চিকিৎসার সময়কাল
              এবং ডেন্টিস্টের অভিজ্ঞতার উপর। টেক ডেন্টালে ২৫ হাজার টাকা দিয়ে
              চিকিৎসা শুরু ব্রেসেস শুরু করা যাবে এবং প্রতি মাসের পেমেন্ট ৬,০০০
              টাকা। (রোগীর জটিলতার উপর নির্ভর করে চিকিৎসা শেষ হতে কত মাস লাগবে
              তা ডাক্তার নির্ধারণ করবেন।)
            </p>

            <p>
              আঁকাবাঁকা ও উচু নিচু দাঁত ঠিক করার জন্য ব্রেসেস চিকিৎসা একটি
              জনপ্রিয় ও কার্যকরী পদ্ধতি। তবে চিকিৎসাটি ব্যয়বহুল ও সময়সাপেক্ষ।
              ব্রেসেস চিকিৎসায় দাঁতের উপরে ব্র্যাকেট লাগিয়ে দেওয়া হয় যা
              দাঁতগুলোকে ধীরে ধীরে চাপ প্রয়োগ করে সঠিক অবস্থানে নিয়ে আসে।
            </p>

            <h4>ব্রেসেস চিকিৎসার সময়কালঃ</h4>

            <p>
              ব্রেসেস চিকিৎসার সময়কাল নির্ভর করে দাঁতের অবস্থান, উচু বা
              আঁকাবাঁকার পরিমাণ এবং বয়সের উপর। সাধারণত, ব্রেসেস চিকিৎসার জন্য ৬
              মাস থেকে ২ বছর পর্যন্ত সময় লেগে থাকে।
            </p>
          </div>
        </div>

        <div>
          <img src={orThodontics}></img>
        </div>
      </div>

<div className="mt-10">
        <OrthodonticsVideo></OrthodonticsVideo>
</div>


<div className="grid grid-cols-2">
  <div>
<h4>ব্রেসেস চিকিৎসার সুবিধা:</h4>
<ul>
<li> দাঁত সোজা করেঃ ব্রেসেস চিকিৎসা আঁকাবাঁকা ও উচু নিচু দাঁত সোজা করে </li> 
<li> দাঁতের কার্যকারিতা উন্নত করেঃ সোজা দাঁত ভালোভাবে পরিষ্কার করা যায় এবং খাওয়ার সময় কম সমস্যা হয়। </li> 
<li> আত্মবিশ্বাস বৃদ্ধি করেঃ সুন্দর দাঁত আত্মবিশ্বাস বৃদ্ধি করে। </li> 
</ul>
  </div>
  <div>

<h4>
  ব্রেসেস চিকিৎসার অসুবিধা:
</h4>


<ul>
   <li>  ব্যয়বহুলঃ ব্রেসেস চিকিৎসা অন্যান্য দাঁতের চিকিৎসার তুলনায় দামি। </li>
 <li>  সময়সাপেক্ষঃ ব্রেসেস চিকিৎসা দীর্ঘ সময় ধরে চলতে পারে। </li>
 <li>  অস্বস্তিঃ ব্রেসেস লাগানোর পর কিছু দিন অস্বস্তি হতে পারে। </li>
 <li>  খাওয়ার সমস্যাঃ ব্রেসেস লাগানোর পর কিছু খাবার খেতে অসুবিধা হতে পারে। তবে, ডেন্টিস্ট আপনাকে ব্রেস-ফ্রেন্ডলি খাবারের তালিকা দেবেন। </li>

</ul>
  </div>
</div>



<div className="grid grid-cols-3 mb-5">
<button className="btn ">  bOOK AN APPOINTMENT  </button> 
<button className="btn ">  Ask Your Question  </button> 
<button className="btn ">  Call: 09638000505  </button> 
</div>


<div>
  <h4>ব্রেসেস চিকিৎসা বিষয়ক কিছু সাধারন প্রশ্ন ও উত্তরঃ</h4>




  <div className="space-y-3">
  {/* 1 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস কি?
    </div>
    <div className="collapse-content text-sm">
      <p>ব্রেসেস হলো ধাতু, প্লাস্টিক বা সিরামিকের তৈরি যন্ত্র যা দাঁত সোজা করতে ব্যবহৃত হয়।</p>
    </div>
  </div>

  {/* 2 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস কত ধরণের?
    </div>
    <div className="collapse-content text-sm">
      <ul className="list-disc ml-5">
        <li>ধাতব ব্রেসেস</li>
        <li>সিরামিক ব্রেসেস</li>
        <li>ডেমন ব্রেসেস</li>
        <li>লিঙ্গুয়াল ব্রেসেস</li>
        <li>ইনভিজিবল ব্রেসেস</li>
      </ul>
    </div>
  </div>

  {/* 3 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস চিকিৎসা কত সময় লাগে?
    </div>
    <div className="collapse-content text-sm">
      <p>ব্রেসেস চিকিৎসার সময় দাঁতের অবস্থা, বয়স ও জটিলতার উপর নির্ভর করে। সাধারণত ৬ মাস থেকে ২ বছর পর্যন্ত সময় লাগে।</p>
    </div>
  </div>

  {/* 4 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস চিকিৎসার খরচ কত?
    </div>
    <div className="collapse-content text-sm">
      <p>বাংলাদেশে ব্রেসেস চিকিৎসার খরচ সাধারণত ৳৫০,০০০ থেকে ৳২,০০,০০০ পর্যন্ত হতে পারে। খরচ নির্ভর করে ব্রেসেসের ধরণ, সময়কাল এবং ডেন্টিস্টের অভিজ্ঞতার উপর।</p>
    </div>
  </div>

  {/* 5 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস চিকিৎসার সুবিধা কি কি?
    </div>
    <div className="collapse-content text-sm">
      <ul className="list-disc ml-5">
        <li>দাঁত সোজা করে</li>
        <li>দাঁতের কার্যকারিতা উন্নত করে</li>
        <li>আত্মবিশ্বাস বৃদ্ধি করে</li>
      </ul>
    </div>
  </div>

  {/* 6 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস চিকিৎসার অসুবিধা কি কি?
    </div>
    <div className="collapse-content text-sm">
      <ul className="list-disc ml-5">
        <li>ব্যয়বহুল</li>
        <li>সময়সাপেক্ষ</li>
        <li>অস্বস্তি</li>
        <li>খাওয়ার সমস্যা</li>
      </ul>
    </div>
  </div>

  {/* 7 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস চিকিৎসার যত্ন কিভাবে নিতে হয়?
    </div>
    <div className="collapse-content text-sm">
      <ul className="list-disc ml-5">
        <li>নিয়মিত ব্রাশ ও ফ্লস করুন</li>
        <li>কঠিন খাবার এড়িয়ে চলুন</li>
        <li>নির্দেশ অনুযায়ী রিটেইনার ব্যবহার করুন</li>
        <li>নিয়মিত দাঁতের ডাক্তারের কাছে চেকআপ করুন</li>
      </ul>
    </div>
  </div>

  {/* 8 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      প্রাপ্তবয়স্করাও কি ব্রেসেস করতে পারবেন?
    </div>
    <div className="collapse-content text-sm">
      <p>হ্যাঁ, প্রাপ্তবয়স্করাও ব্রেসেস চিকিৎসা করতে পারবেন। বয়স কোনো বাধা নয়।</p>
    </div>
  </div>

  {/* 9 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেসের বিকল্প কি কি?
    </div>
    <div className="collapse-content text-sm">
      <p>শুধু ফাঁকা দাঁতের জন্য বিকল্প হিসেবে কম্পোজিট ভিনিয়ার ব্যবহার করা যেতে পারে।</p>
    </div>
  </div>

  {/* 10 */}
  <div tabIndex={0} className="collapse collapse-plus bg-base-100 border border-base-300">
    <div className="collapse-title font-semibold">
      ব্রেসেস নেওয়ার সিদ্ধান্তের আগে কি করতে হবে?
    </div>
    <div className="collapse-content text-sm">
      <p>চিকিৎসার আগে একজন অভিজ্ঞ দাঁতের ডাক্তারের সাথে বিস্তারিত পরামর্শ করা জরুরি।</p>
    </div>
  </div>
</div>

</div>


    </div>
  );
};

export default Orthodontics;
