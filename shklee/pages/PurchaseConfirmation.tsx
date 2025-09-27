
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db, ref, update, get } from '../services/firebase';
import LoadingSpinner from '../components/LoadingSpinner';

const PurchaseConfirmationPage: React.FC = () => {
    const { packageId } = useParams<{ packageId: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [message, setMessage] = useState('جارٍ تأكيد عملية الشراء...');

    useEffect(() => {
        const confirmPurchase = async () => {
            if (!user || !packageId) {
                setMessage('خطأ: المستخدم غير مسجل الدخول أو الحزمة غير صالحة.');
                setTimeout(() => navigate('/home'), 3000);
                return;
            }

            const amountToAdd = parseInt(packageId, 10);
            if (isNaN(amountToAdd) || amountToAdd <= 0) {
                setMessage('خطأ: كمية كوينز غير صالحة.');
                setTimeout(() => navigate('/home'), 3000);
                return;
            }

            const userRef = ref(db, `users/${user.uid}`);
            try {
                const snapshot = await get(userRef);
                if (snapshot.exists()) {
                    const currentCoins = snapshot.val().coins || 0;
                    await update(userRef, {
                        coins: currentCoins + amountToAdd
                    });
                    setMessage(`تم تأكيد الشراء وإضافة ${amountToAdd.toLocaleString()} كوينز بنجاح!`);
                }
            } catch (error) {
                console.error("Failed to update coins:", error);
                setMessage('حدث خطأ أثناء إضافة الكوينز.');
            } finally {
                setTimeout(() => navigate('/home'), 3000);
            }
        };

        confirmPurchase();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user, packageId, navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
            <LoadingSpinner />
            <h1 className="text-3xl font-bold mt-6">{message}</h1>
            <p className="mt-2 text-lg">سيتم إعادة توجيهك قريباً...</p>
        </div>
    );
};

export default PurchaseConfirmationPage;
