import React from 'react';
import Header from '../components/Header';
import Button from '../components/Button';

interface CoinPackage {
    amount: number;
}

const coinPackages: CoinPackage[] = [
    { amount: 1000 },
    { amount: 5000 },
    { amount: 15000 },
    { amount: 30000 },
    { amount: 50000 },
];

const PurchasePage: React.FC = () => {

    const handlePurchase = () => {
        // This is a simulated flow. It does not navigate.
        alert('يتم تأكيد الشراء عبر قوقل بلاي.');
    };

    return (
        <div style={{ direction: 'rtl' }}>
            <Header />
            <main className="container mx-auto p-8">
                <h1 className="text-4xl font-bold text-center mb-8">شراء كوينز</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {coinPackages.map(pkg => (
                        <div key={pkg.amount} className="bg-black bg-opacity-20 p-6 rounded-lg flex flex-col items-center text-center shadow-lg">
                            <div className="text-5xl mb-3">💰</div>
                            <h2 className="text-3xl font-bold text-yellow-300 mb-4">{pkg.amount.toLocaleString()} كوينز</h2>
                            <Button onClick={handlePurchase} className="w-full text-lg">
                                شراء
                            </Button>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default PurchasePage;