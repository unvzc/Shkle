
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithGoogle } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/Button';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      navigate('/home');
    } catch (error) {
      console.error("Login failed:", error);
    }
  };
  
  // If user is already logged in, redirect to home
  React.useEffect(() => {
    if(user) {
        navigate('/home');
    }
  }, [user, navigate]);


  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4" style={{direction: 'rtl'}}>
      <div className="text-center bg-black bg-opacity-20 p-10 rounded-2xl shadow-2xl">
        <h1 className="text-6xl font-bold mb-4 text-yellow-300">شكلي إذا</h1>
        <p className="text-xl mb-8">اكتب أظرف تعليق على الصورة واربح!</p>
        <Button onClick={handleLogin} className="text-2xl px-8 py-4">
          تسجيل الدخول بحساب جوجل
        </Button>
      </div>
    </div>
  );
};

export default LoginPage;
