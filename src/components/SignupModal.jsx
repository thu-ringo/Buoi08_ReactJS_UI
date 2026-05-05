import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function SignupModal() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const canSubmit =
    firstName.trim() && lastName.trim() && email.trim() && password.trim().length >= 8;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
       <div className="bg-white rounded-md shadow-xs relative w-[538px] h-[591px] flex flex-col items-center">
          {/* Close Button */}
          <button 
           onClick={() => navigate("/")}
           className="absolute top-4 right-4 text-neutral-900 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors z-10"
          >
           <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <h1 className="absolute top-[24px] font-poppins text-[32px] leading-[48px] font-bold text-[#171A1F]">
             Sign up
          </h1>

          {/* First Name */}
          <div className="absolute top-[92px] left-[28px] flex flex-col gap-1">
             <label className="font-manrope text-[14px] leading-[22px] font-normal text-gray-700">First name</label>
             <input
               type="text"
               value={firstName}
               onChange={(e) => setFirstName(e.target.value)}
               placeholder="Input first name"
               className="w-[231px] h-[36px] px-3 font-manrope text-[14px] leading-[22px] bg-[#F3F4F6] hover:bg-[#F3F4F6] focus:bg-white rounded-md outline-none focus:ring-2 focus:ring-primary-200 transition-all placeholder:text-[#BCC1CA]"
             />
          </div>

          {/* Last Name */}
          <div className="absolute top-[92px] left-[279px] flex flex-col gap-1">
             <label className="font-manrope text-[14px] leading-[22px] font-normal text-gray-700">Last name</label>
             <input
               type="text"
               value={lastName}
               onChange={(e) => setLastName(e.target.value)}
               placeholder="Input last name"
               className="w-[231px] h-[36px] px-3 font-manrope text-[14px] leading-[22px] bg-[#F3F4F6] hover:bg-[#F3F4F6] focus:bg-white rounded-md outline-none focus:ring-2 focus:ring-primary-200 transition-all placeholder:text-[#BCC1CA]"
             />
          </div>

          {/* Email */}
          <div className="absolute top-[171px] left-[28px] flex flex-col gap-1">
             <label className="font-manrope text-[14px] leading-[22px] font-normal text-gray-700">Email</label>
             <input
               type="email"
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               placeholder="example.email@gmail.com"
               className="w-[482px] h-[36px] px-3 font-manrope text-[14px] leading-[22px] bg-[#F3F4F6] hover:bg-[#F3F4F6] focus:bg-white rounded-md outline-none focus:ring-2 focus:ring-primary-200 transition-all placeholder:text-[#BCC1CA]"
             />
          </div>

          {/* Password */}
          <div className="absolute top-[250px] left-[28px] flex flex-col gap-1">
             <label className="font-manrope text-[14px] leading-[22px] font-normal text-gray-700">Password</label>
             <div className="relative w-[482px]">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter at least 8+ characters"
                  className="w-full h-[36px] pl-3 pr-[34px] font-manrope text-[14px] leading-[22px] bg-[#F3F4F6] hover:bg-[#F3F4F6] focus:bg-white rounded-md outline-none focus:ring-2 focus:ring-primary-200 transition-all placeholder:text-[#BCC1CA]"
                />
                <svg className="absolute top-[10px] right-[12px] w-[16px] h-[16px] text-[#BCC1CA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"></path></svg>
             </div>
          </div>

          {/* Checkbox context */}
          <div className="absolute top-[329px] left-[28px] flex items-center gap-2">
             <input type="checkbox" defaultChecked className="w-5 h-5 accent-[#F44B87] rounded border-gray-300" />
             <span className="font-poppins text-[15px] leading-[22px] text-[#171A1F]">
                By signing up, I agree with the <span className="text-[#F44B87]">Terms of Use</span> & <span className="text-[#F44B87]">Privacy Policy</span>
             </span>
          </div>

          {/* Sign up Button */}
          <button
            disabled={!canSubmit}
            onClick={() => navigate('/dashboard')}
            className="absolute top-[371px] left-[28px] w-[482px] h-[44px] flex items-center justify-center bg-[#F44B87] hover:bg-[#F0105E] active:bg-[#D20D52] disabled:opacity-40 text-white font-manrope text-[16px] leading-[26px] font-normal rounded-md transition-colors"
          >
             Sign up
          </button>

          {/* Already have account */}
          <div className="absolute top-[435px] w-full text-center">
             <span className="font-poppins text-[14px] leading-[22px] text-[#171A1F]">Already have an account? </span>
             <Link to="/auth" state={{ showLogin: true }} className="text-[#F44B87] hover:underline font-normal text-[14px] cursor-pointer">Log in</Link>
          </div>

          {/* OR line */}
          <div className="absolute top-[483px] w-[482px] left-[28px] flex items-center gap-4">
             <div className="flex-1 h-px bg-gray-200"></div>
             <span className="font-manrope text-[14px] leading-[22px] text-[#565E6C]">OR</span>
             <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social Buttons */}
          <div className="absolute top-[519px] w-full flex justify-center gap-4">
             <button className="w-12 h-12 rounded-full bg-[#C71610] hover:bg-[#8A0F0B] active:bg-[#5C0A07] text-white flex items-center justify-center transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z"/></svg>
             </button>
             <button className="w-12 h-12 rounded-full bg-[#335CA6] hover:bg-[#233F72] active:bg-[#172A4C] text-white flex items-center justify-center transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
             </button>
             <button className="w-12 h-12 rounded-full bg-[#171A1F] hover:bg-[#262A33] active:bg-[#323842] text-white flex items-center justify-center transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg>
             </button>
          </div>
       </div>
    </div>
  );
}
