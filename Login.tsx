
import React, { useState, useEffect, useRef } from 'react';
import { EMPIRE_NAME_AR } from '../constants';
import { User } from '../types';
import { auth, isConfigured } from '../firebaseConfig';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

interface LoginProps {
  onEnter: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onEnter }) => {
  const [stage, setStage] = useState<'splash' | 'login'>('splash');
  const [error, setError] = useState('');
  const introAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    introAudioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.m4a');
  }, []);

  const handleStartGame = () => {
    introAudioRef.current?.play().catch(e => console.log("Audio blocked", e));
    setStage('login');
  };

  const handleGoogleLogin = async () => {
    if (!isConfigured || !auth) {
        setError("⚠️ مفاتيح Firebase غير صحيحة. يرجى ضبط ملف firebaseConfig.ts");
        return;
    }
    const provider = new GoogleAuthProvider();
    try {
        await signInWithPopup(auth, provider);
        // State change is handled by onAuthStateChanged in App.tsx
    } catch (err: any) {
        console.error("Login failed", err);
        setError("فشل تسجيل الدخول. يرجى المحاولة مرة أخرى.");
    }
  };

  // --- SPLASH SCREEN ---
  if (stage === 'splash') {
    return (
      <button 
        onClick={handleStartGame}
        className="fixed inset-0 z-[60] bg-slate-950 flex flex-col items-center justify-center cursor-pointer"
      >
        <div className="text-6xl mb-6 text-amber-500">
            <i className="fa-brands fa-fort-awesome"></i>
        </div>
        <h1 className="text-4xl font-black text-white font-arabic mb-2 tracking-tighter">
            {EMPIRE_NAME_AR}
        </h1>
        <p className="text-sm text-slate-500 font-english uppercase tracking-widest">Empire of Ayoub</p>
        
        <div className="mt-12 text-sm text-amber-500 animate-pulse">
            اضغط للدخول
        </div>
      </button>
    );
  }

  // --- LOGIN FORM ---
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-950 overflow-hidden animate-in fade-in duration-500">
      
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-md w-full mx-auto flex flex-col items-center pb-10">
          
          <div className="text-center mb-12">
            <h1 className="text-4xl font-black text-amber-500 font-arabic mb-2">
              {EMPIRE_NAME_AR}
            </h1>
            <p className="text-sm text-slate-400 font-arabic">سجل دخولك لتنافس على العرش</p>
          </div>

          <div className="w-full space-y-4">
             {error && (
                 <div className="bg-red-900/20 border border-red-500/50 text-red-400 text-xs p-3 rounded-xl text-center font-arabic">
                     {error}
                 </div>
             )}

             {!isConfigured && (
                 <div className="bg-yellow-900/20 border border-yellow-500/50 text-yellow-400 text-xs p-3 rounded-xl text-center font-arabic mb-4">
                     تنبيه: لم يتم إعداد مفاتيح Firebase في الكود. التطبيق لن يعمل حتى يتم إضافة المفاتيح في ملف firebaseConfig.ts.
                 </div>
             )}

             <button 
                onClick={handleGoogleLogin}
                className="w-full bg-white text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-slate-100 transition-colors shadow-lg active:scale-95"
             >
                 <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-6 h-6" alt="Google" />
                 <span>دخول سريع (Google)</span>
             </button>

             <p className="text-[10px] text-slate-600 text-center px-4 leading-relaxed mt-4">
                 يتم حفظ تقدمك سحابياً. لا توجد حسابات وهمية، المنافسة حقيقية.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
