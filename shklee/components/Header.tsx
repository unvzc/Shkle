import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { logOut, db, ref, update } from '../services/firebase';
import Button from './Button';

const AvatarModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  ownedAvatars: string[];
  currentAvatar: string;
  onSelect: (avatar: string) => void;
}> = ({ isOpen, onClose, ownedAvatars, currentAvatar, onSelect }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-primary border-2 border-secondary rounded-lg p-6 max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4 text-center">اختر الأفاتار</h2>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 max-h-80 overflow-y-auto p-2">
          {ownedAvatars.map((avatar) => (
            <div
              key={avatar}
              onClick={() => onSelect(avatar)}
              className={`p-2 rounded-lg cursor-pointer text-5xl flex items-center justify-center transition-all duration-200 ${
                currentAvatar === avatar ? 'bg-secondary ring-2 ring-yellow-300' : 'bg-black bg-opacity-25 hover:bg-secondary'
              }`}
            >
              {avatar}
            </div>
          ))}
        </div>
        <Button onClick={onClose} className="mt-6 w-full">إغلاق</Button>
      </div>
    </div>
  );
};

const Header: React.FC = () => {
  const { playerData, user } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = async () => {
    await logOut();
    navigate('/');
  };
  
  const handleSelectAvatar = async (avatar: string) => {
      if (!user) return;
      const userRef = ref(db, `users/${user.uid}`);
      await update(userRef, { avatar });
      setIsModalOpen(false); // Close modal on selection
  };

  return (
    <>
      <header className="p-4 bg-black bg-opacity-20 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          {playerData ? (
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => setIsModalOpen(true)}>
              <div className="text-4xl">{playerData.avatar}</div>
              <div>
                <p className="font-bold text-lg">{playerData.name}</p>
                <p className="text-yellow-300 font-bold">💰 {playerData.coins.toLocaleString()}</p>
              </div>
            </div>
          ) : (
            <div>Loading...</div>
          )}
          <div className="flex items-center gap-2">
            <Button onClick={() => navigate('/home')} className="px-4 py-2 text-sm">الرئيسية</Button>
            <Button onClick={handleLogout} variant="danger" className="px-4 py-2 text-sm">خروج</Button>
          </div>
        </div>
      </header>
      {playerData && (
         <AvatarModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            ownedAvatars={playerData.ownedAvatars}
            currentAvatar={playerData.avatar}
            onSelect={handleSelectAvatar}
         />
      )}
    </>
  );
};

export default Header;
