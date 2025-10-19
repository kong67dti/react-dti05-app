import React from 'react';
import NavBar from '../components/NavBar';
import profile from './../assets/profile.png';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import img1 from './../assets/img1.png';
import img2 from './../assets/img2.png';
import img3 from './../assets/img3.png';
import img4 from './../assets/img4.png';
import img5 from './../assets/img5.png';
import img6 from './../assets/img6.png';
import img7 from './../assets/img7.png';
import img8 from './../assets/img8.png';
import img9 from './../assets/img9.png';

export default function Home() {
  const hc = { color: 'yellow' };

  return (
    <>
      <NavBar hc={hc} />

      {/* ส่วนบน: ข้อความ + รูปโปรไฟล์ */}
      <div className='flex items-center justify-center mr-20 mt-20'>
        <div className='text-white mr-20'>
          <h1 style={{ fontFamily: 'Lora' }} className='text-6xl font-bold'>
            Frontend Web
          </h1>
          <h1 style={{ fontFamily: 'Lora' }} className='text-6xl font-bold'>
            Developer!
          </h1>
          <br />
          <span className='text-xl'>Hi, I'm NiniN SAU, A passionate Front-end</span>
          <br />
          <span className='text-xl'>Web Developer based in Thailand</span>
          <br />
          <div className='flex mt-6'>
            <FaLinkedinIn className='mr-2 text-5xl bg-white text-black p-2 rounded-full' />
            <FaGithub className='mr-2 text-5xl bg-black text-white  rounded-full' />
          </div>
        </div>

        <div className='ml-20'>
          <img className='w-100 ml-50' src={profile} alt='profile' />
        </div>
      </div>

      {/* ส่วนล่าง: รูปภาพ img1 - img9 */}
        <div className='text-white  flex justify-center mt-20  text-xl'>
          My Tech Stacks
        </div>
      
        <div className='flex items-center justify-center mt-10 gap-10' >
            <img className='w-10 ' src={img7} alt="img7" />
            <img className='w-10 ' src={img6} alt="img6" />
            <img className='w-10 ' src={img4} alt="img4" />
            <img className='w-10 ' src={img8} alt="img8" />
            <img className='w-10 ' src={img9} alt="img9" />
            <img className='w-10 ' src={img5} alt="img5" />
            <img className='w-10 ' src={img1} alt="img1" />
            <img className='w-10 ' src={img3} alt="img3" />
            <img className='w-10 ' src={img2} alt="img2" />
        </div>
        
    </>
  );
}
