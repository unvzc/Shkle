import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Header from '../components/Header';
import { db, ref, set, serverTimestamp, get } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Game, GameState, Player } from '../types';
import { REACTION_IMAGES } from '../constants';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { playerData, user } = useAuth();
  const [isJoiningPrivate, setIsJoiningPrivate] = useState(false);
  const [roomCode, setRoomCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  
  const createGameId = () => Math.random().toString(36).substring(2, 8).toUpperCase();

  const createAndJoinGame = async (isPrivate: boolean) => {
    if (!user || !playerData) return;
    
    const gameId = createGameId();
    const gameRef = ref(db, `games/${gameId}`);

    const newPlayer: Player = {
      uid: user.uid,
      name: playerData.name,
      avatar: playerData.avatar,
      isBot: false,
      isHost: true,
      score: 0
    };

    const newGame: Game = {
      id: gameId,
      hostId: user.uid,
      players: { [user.uid]: newPlayer },
      state: GameState.Waiting,
      round: 0,
      currentReaction: REACTION_IMAGES[0],
      submissions: {},
      timer: 0,
      createdAt: serverTimestamp() as any,
      isPrivate: isPrivate,
      voters: {}
    };
    
    await set(gameRef, newGame);
    navigate(`/gameroom/${gameId}`);
  };

  const findAndJoinPublicGame = async () => {
    setIsSearching(true);
    const gamesRef = ref(db, 'games');
    const snapshot = await get(gamesRef);

    if (!snapshot.exists()) {
        createAndJoinGame(false);
        return;
    }
  
    const games = snapshot.val();
    let availableGameId: string | null = null;
  
    for (const gameId in games) {
        const game = games[gameId] as Game;
        const playerCount = game.players ? Object.keys(game.players).length : 0;
        if (!game.isPrivate && game.state === GameState.Waiting && playerCount < 6) {
            availableGameId = gameId;
            break;
        }
    }

    if (availableGameId) {
        navigate(`/gameroom/${availableGameId}`);
    } else {
        createAndJoinGame(false);
    }
    setIsSearching(false);
  };


  const joinPrivateGame = () => {
     if(roomCode.trim()) {
        navigate(`/gameroom/${roomCode.trim().toUpperCase()}`);
     }
  };

  return (
    <div style={{direction: 'rtl'}}>
      <Header />
      <main className="container mx-auto p-8 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold mb-10">اختر طريقة اللعب</h1>
        <div className="space-y-6 w-full max-w-sm">
          {isSearching ? <LoadingSpinner/> : (
            <Button onClick={findAndJoinPublicGame} className="w-full text-2xl py-4">
              لعب أونلاين
            </Button>
          )}
          
          {!isJoiningPrivate && (
             <div className="space-y-6 w-full">
                <Button onClick={() => createAndJoinGame(true)} className="w-full text-2xl py-4">
                    إنشاء غرفة خاصة
                </Button>
                <Button onClick={() => setIsJoiningPrivate(true)} variant="secondary" className="w-full text-2xl py-4">
                    الانضمام لغرفة خاصة
                </Button>
             </div>
          )}

          {isJoiningPrivate && (
            <div className="bg-black bg-opacity-20 p-6 rounded-lg space-y-4">
                <input 
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="أدخل كود الغرفة"
                    className="w-full p-3 rounded-lg bg-white text-gray-800 text-center text-xl tracking-widest"
                />
                <Button onClick={joinPrivateGame} className="w-full text-xl py-3">انضمام</Button>
                <Button onClick={() => setIsJoiningPrivate(false)} variant="secondary" className="w-full text-xl py-3">إلغاء</Button>
            </div>
          )}

          <Button onClick={() => navigate('/store')} className="w-full text-2xl py-4 mt-8">
            المتجر
          </Button>
           <Button onClick={() => navigate('/purchase')} className="w-full text-2xl py-4 bg-yellow-500 hover:bg-yellow-600">
            شراء كوينز 💰
          </Button>
        </div>
      </main>
    </div>
  );
};

export default HomePage;