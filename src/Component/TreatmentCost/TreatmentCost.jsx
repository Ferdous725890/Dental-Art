import React from 'react'
import { useNavigate } from 'react-router'

const TreatmentCost = () => {
  const navigate = useNavigate()

  const handleChange = (e) => {
    const value = e.target.value
    if (value) navigate(value)
  }

  return (
    <div className='container mx-auto w-3/5'>
      <h3 className='mb-10 text-center mt-10'>
        চিকিৎসার খরচের হিসাব
      </h3>

      <select className="select select-bordered w-full"
        onChange={handleChange}>
        
        <option value="">চিকিৎসা নির্বাচন করুন</option>

        <option value="consult">ডাক্তারের পরামর্শ ফি</option>
        <option value="emptyTooth">ফাঁকা দাঁতের চিকিৎসা</option>
        <option value="scaling">স্কেলিং + পলিশিং</option>
        <option value="filling">দাঁতের গর্তের ফিলিং</option>
        <option value="rootCanal">রুট ক্যানেল চিকিৎসা</option>
        <option value="dentalCap">ডেন্টাল ক্যাপ</option>
        <option value="newTeeth">নতুন দাঁত লাগানো</option>
        <option value="braces">আঁকা-বাঁকা দাঁতের চিকিৎসা</option>
        <option value="toothRemove">দাঁত তোলা</option>
        <option value="adultRemove">বড়দের দাঁত তোলা</option>
        <option value="kidsRemove">বাচ্চাদের দাঁত তোলা</option>
        <option value="implant">ডেন্টাল ইমপ্ল্যান্ট</option>
      </select>
    </div>
  )
}

export default TreatmentCost





    
    
    
    
    
    
    
    
    













// import React from 'react'
// import { Outlet } from 'react-router'

// const TreatmentCost = () => {
//   return (
//     <div className='container mx-auto w-3/5'>

// <div>
//     <h3 className='mb-10 text-center mt-10 '>
//         চিকিৎসার খরচের হিসাব

//     </h3>
// </div>


//       <form action="">
//         <select className="select select-bordered w-full">
//           <option disabled selected>
//             চিকিৎসা নির্বাচন করুন
//           </option>

//           <option>ডাক্তারের পরামর্শ ফি</option>
          // <option>ফাঁকা দাঁতের চিকিৎসা</option>
          // <option>স্কেলিং + পলিশিং</option>
          // <option>দাঁতের গর্তের ফিলিং</option>
          // <option>রুট ক্যানেল চিকিৎসা</option>
          // <option>ডেন্টাল ক্যাপ</option>
          // <option>নতুন দাঁত লাগানো</option>
          // <option>আঁকা-বাঁকা দাঁতের চিকিৎসা</option>
          // <option>দাঁত তোলা</option>
          // <option>বড়দের দাঁত তোলা</option>
          // <option>বাচ্চাদের দাঁত তোলা</option>
          // <option>ডেন্টাল ইমপ্ল্যান্ট</option>
//         </select>
//       </form>







// <Outlet></Outlet>



//     </div>
//   )
// }

// export default TreatmentCost








// // import React from 'react'

// // const TreatmentCost = () => {
// //   return (
// //     <div>
// //       <form action="">
// //         <select className="select select-bordered w-full">
// //           <option disabled selected>
// //             Select a Treatment
// //           </option>

// //           <option>Doctor Consultation Fee</option>
// //           <option>Treatment for Missing Tooth</option>
// //           <option>Scaling & Polishing</option>
// //           <option>Dental Filling</option>
// //           <option>Root Canal Treatment</option>
// //           <option>Denture Cap</option>
// //           <option>Dental Crown / New Tooth Replacement</option>
// //           <option>Orthodontic Treatment</option>
// //           <option>Tooth Extraction</option>
// //           <option>Wisdom Tooth Extraction</option>
// //           <option>Child Tooth Extraction</option>
// //           <option>Dental Implant</option>
// //         </select>
// //       </form>
// //     </div>
// //   )
// // }

// // export default TreatmentCost
