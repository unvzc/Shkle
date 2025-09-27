
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, ref, update, get } from '../services/firebase';
import Header from '../components/Header';
import Button from '../components/Button';
import { STORE_AVATARS, STORE_SOUNDS, STORE_POWERUPS } from '../constants';
import { StoreItem, PlayerData } from '../types';

type Category = 'avatars' | 'sounds' | 'powerups';

const StorePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Category>('avatars');
  const { playerData, user } = useAuth();
  const [message, setMessage] = useState('');

  const handlePurchase = async (item: StoreItem, category: Category) => {
    if (!playerData || !user) return;
    if (playerData.coins < item.price) {
        setMessage('ليس لديك كوينز كافية!');
        setTimeout(() => setMessage(''), 3000);
        return;
    }

    const userRef = ref(db, `users/${user.uid}`);
    const updates: Partial<PlayerData> = {};

    try {
        const currentDataSnapshot = await get(userRef);
        if (!currentDataSnapshot.exists()) return;
        const currentData: PlayerData = currentDataSnapshot.val();

        updates.coins = currentData.coins - item.price;

        if (category === 'avatars') {
            if (currentData.ownedAvatars?.includes(item.id)) {
                setMessage('أنت تمتلك هذا الأفاتار بالفعل!');
                setTimeout(() => setMessage(''), 3000);
                return;
            }
            updates.ownedAvatars = [...(currentData.ownedAvatars || []), item.id];
        } else if (category === 'sounds') {
             if (currentData.ownedSounds?.includes(item.id)) {
                setMessage('أنت تمتلك هذا الصوت بالفعل!');
                setTimeout(() => setMessage(''), 3000);
                return;
            }
            updates.ownedSounds = [...(currentData.ownedSounds || []), item.id];
        } else if (category === 'powerups') {
            const currentPowerUps = currentData.ownedPowerUps || { doubleCoins: 0, aiAssist: 0, addVote: 0 };
            updates.ownedPowerUps = {
                ...currentPowerUps,
                [item.id]: (currentPowerUps[item.id as keyof typeof currentPowerUps] || 0) + 1
            };
        }
        
        await update(userRef, updates);
        setMessage('تم الشراء بنجاح!');
        setTimeout(() => setMessage(''), 3000);
    } catch (error) {
        console.error("Purchase failed: ", error);
        setMessage('حدث خطأ أثناء الشراء.');
        setTimeout(() => setMessage(''), 3000);
    }
  };

  const renderItems = (items: StoreItem[], category: Category) => (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {items.map(item => (
        <div key={item.id} className="bg-black bg-opacity-20 p-4 rounded-lg flex flex-col items-center justify-between text-center">
          <div className="text-4xl mb-2">{category === 'avatars' ? item.id : '🎵'}</div>
          <h3 className="font-semibold h-12">{item.name}</h3>
          <Button onClick={() => handlePurchase(item, category)} className="mt-2 w-full">
            شراء (💰 {item.price})
          </Button>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{direction: 'rtl'}}>
      <Header />
      <main className="container mx-auto p-8">
        <h1 className="text-4xl font-bold text-center mb-8">المتجر</h1>
        
        {message && <div className="text-center p-4 mb-4 rounded-lg bg-secondary">{message}</div>}

        <div className="flex justify-center mb-6 border-b-2 border-secondary pb-2">
          <button onClick={() => setActiveTab('avatars')} className={`px-6 py-2 text-xl font-bold ${activeTab === 'avatars' ? 'bg-secondary rounded-t-lg' : ''}`}>أفاتارات</button>
          <button onClick={() => setActiveTab('sounds')} className={`px-6 py-2 text-xl font-bold ${activeTab === 'sounds' ? 'bg-secondary rounded-t-lg' : ''}`}>أصوات الفوز</button>
          <button onClick={() => setActiveTab('powerups')} className={`px-6 py-2 text-xl font-bold ${activeTab === 'powerups' ? 'bg-secondary rounded-t-lg' : ''}`}>أدوات مساعدة</button>
        </div>

        <div>
          {activeTab === 'avatars' && renderItems(STORE_AVATARS, 'avatars')}
          {activeTab === 'sounds' && renderItems(STORE_SOUNDS, 'sounds')}
          {activeTab === 'powerups' && renderItems(STORE_POWERUPS, 'powerups')}
        </div>
      </main>
    </div>
  );
};

export default StorePage;
