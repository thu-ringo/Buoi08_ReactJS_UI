import React from 'react';
import LoginModal from '../components/LoginModal';
import SignupModal from '../components/SignupModal';
import { useLocation } from 'react-router-dom';
import { assets } from '../lib/assets';

export default function Home() {
  const location = useLocation();
  const showSignup = location.state?.showSignup;
  const showLogin = location.state?.showLogin || !showSignup; // default to login modal if neither is explicitly set, based on requirements

  return (
    <div className="w-full relative min-h-[800px] bg-gray-50 flex justify-center pt-8">
       {/* Dummy Home Background mimicking the first image */}
       <div className="absolute inset-0 max-w-[1280px] mx-auto opacity-40 pointer-events-none p-8">
          <div className="w-full h-80 bg-gray-200 rounded-2xl mb-8 relative overflow-hidden">
             <img src={assets.dish} className="w-full h-full object-cover blur-sm" alt="bg" />
          </div>
          <div className="grid grid-cols-4 gap-6">
             {[1,2,3,4].map(i => (
                <div key={i} className="h-64 bg-white rounded-xl shadow-sm border border-gray-100"></div>
             ))}
          </div>
       </div>

       {showLogin && !showSignup && <LoginModal />}
       {showSignup && <SignupModal />}
    </div>
  );
}
