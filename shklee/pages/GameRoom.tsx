import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { db, ref, onValue, off, update, set, get, onDisconnect } from '../services/firebase';
import { Game, Player, GameState, Submission, PlayerData } from '../types';
import Header from '../components/Header';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import { REACTION_IMAGES, BOT_NAMES, STORE_AVATARS } from '../constants';
import { getAICaption } from '../services/geminiService';

const GameRoom: React.FC = () => {
    const { id: gameId } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user, playerData } = useAuth();
    const [game, setGame] = useState<Game | null>(null);
    const [loading, setLoading] = useState(true);
    const [caption, setCaption] = useState('');
    const [error, setError] = useState('');
    const [hasUsedAIAssist, setHasUsedAIAssist] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    const gameLoopTimerRef = useRef<NodeJS.Timeout | null>(null);
    const isHost = user?.uid === game?.hostId;
    const playerInGame = user ? game?.players[user.uid] : null;


    // Join game and set disconnect handler
    useEffect(() => {
        if (!user || !playerData || !gameId) return;

        const gameRef = ref(db, `games/${gameId}`);
        const playerRef = ref(db, `games/${gameId}/players/${user.uid}`);

        get(gameRef).then(snapshot => {
            if (snapshot.exists()) {
                const gameData = snapshot.val() as Game;
                 if (!gameData.players || !gameData.players[user.uid]) {
                    const newPlayer: Player = {
                        uid: user.uid,
                        name: playerData.name,
                        avatar: playerData.avatar,
                        isBot: false,
                        isHost: gameData.hostId === user.uid,
                        score: 0,
                        powerUpsUsed: {}
                    };
                    set(playerRef, newPlayer);
                }
                onDisconnect(playerRef).remove();
            } else {
                setError('الغرفة غير موجودة!');
            }
        });
        
        return () => {
            onDisconnect(playerRef).cancel();
        };

    }, [user, playerData, gameId]);

    // If host disconnects, remove the entire game
     useEffect(() => {
        if (!isHost || !gameId) return;
        const gameRef = ref(db, `games/${gameId}`);
        onDisconnect(gameRef).remove();
        return () => {
            onDisconnect(gameRef).cancel();
        }
    }, [isHost, gameId]);

    // Game state listener
    useEffect(() => {
        if (!gameId) return;
        const gameRef = ref(db, `games/${gameId}`);
        const listener = onValue(gameRef, (snapshot) => {
            if (snapshot.exists()) {
                const gameData = snapshot.val();
                setGame(gameData);
                if (gameData.state !== GameState.Writing) {
                    setHasUsedAIAssist(false);
                }
            } else {
                setError('تم إغلاق الغرفة.');
                setTimeout(() => navigate('/home'), 3000);
            }
            setLoading(false);
        });
        return () => off(gameRef, 'value', listener);
    }, [gameId, navigate]);

     // UI Countdown Timer Effect
    useEffect(() => {
        let interval: NodeJS.Timeout | null = null;
        if (game?.state === GameState.Writing) {
            setTimeLeft(60);
        } else if (game?.state === GameState.Voting) {
            setTimeLeft(20);
        } else {
            setTimeLeft(0);
            return;
        }

        interval = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [game?.state, game?.round]);

    // --- HOST GAME LOGIC ---

    const transitionToVoting = useCallback(async () => {
        if (!gameId) return;
        const gameSnapshot = await get(ref(db, `games/${gameId}`));
        if (!gameSnapshot.exists() || gameSnapshot.val().state !== GameState.Writing) return;
        
        const currentGame = gameSnapshot.val() as Game;
        const bots = Object.values(currentGame.players).filter(p => p.isBot);
        const updates: any = {};
        
        for (const bot of bots) {
             if (!currentGame.submissions?.[bot.uid]) {
                const botCaption = await getAICaption();
                updates[`games/${gameId}/submissions/${bot.uid}`] = {
                    playerId: bot.uid,
                    playerName: bot.name,
                    playerAvatar: bot.avatar,
                    caption: botCaption,
                    votes: []
                };
             }
        }
        updates[`games/${gameId}/state`] = GameState.Voting;
        await update(ref(db), updates);
    }, [gameId]);
    
    const transitionToResults = useCallback(async () => {
        if (!gameId) return;
        const gameSnapshot = await get(ref(db, `games/${gameId}`));
        if (!gameSnapshot.exists() || gameSnapshot.val().state !== GameState.Voting) return;
        const currentGame = gameSnapshot.val() as Game;
        
        let submissions = currentGame.submissions ? JSON.parse(JSON.stringify(currentGame.submissions)) : {};

        // Apply +1 vote power-up
        for (const playerId in currentGame.players) {
            const player = currentGame.players[playerId];
            if (player.powerUpsUsed?.addVote && submissions[playerId]) {
                submissions[playerId].votes.push(playerId); // Add a self-vote
            }
        }

        const submissionsList = Object.values(submissions || {}) as Submission[];
        if (submissionsList.length === 0) {
            startNextRound();
            return;
        }
    
        let maxVotes = 0;
        submissionsList.forEach(s => {
            if (s.votes.length > maxVotes) {
                maxVotes = s.votes.length;
            }
        });

        const winners = submissionsList.filter(s => s.votes.length === maxVotes && maxVotes > 0);
        const updates: any = {};
        
        if (winners.length > 1) { // Tie
            updates[`games/${gameId}/isTie`] = true;
            updates[`games/${gameId}/winnerId`] = null;
        } else if (winners.length === 1) { // Single Winner
            const winner = winners[0];
            const winningPlayer = currentGame.players[winner.playerId];
            const coinReward = winningPlayer.powerUpsUsed?.doubleCoins ? 10 : 5;

            const playerIds = Object.keys(currentGame.players);
            for (const pid of playerIds) {
                const playerInGame = currentGame.players[pid];
                if(playerInGame.isBot) continue;
        
                const userRef = ref(db, `users/${pid}`);
                const userSnap = await get(userRef);
                if (userSnap.exists()) {
                    const userData = userSnap.val() as PlayerData;
                    if (pid === winner.playerId) {
                        updates[`users/${pid}/coins`] = userData.coins + coinReward;
                    } else {
                        updates[`users/${pid}/coins`] = Math.max(0, userData.coins - 2);
                    }
                }
            }
            updates[`games/${gameId}/winnerId`] = winner.playerId;
            updates[`games/${gameId}/isTie`] = false;
        } else { // No winner
             updates[`games/${gameId}/winnerId`] = null;
             updates[`games/${gameId}/isTie`] = false;
        }
        
        updates[`games/${gameId}/state`] = GameState.Results;
        await update(ref(db), updates);
    }, [gameId]);

    const startNextRound = useCallback(async () => {
        if (!gameId) return;
        const gameSnapshot = await get(ref(db, `games/${gameId}`));
        if (!gameSnapshot.exists()) return;
        const currentGame = gameSnapshot.val() as Game;

        const updates: any = {};
        Object.keys(currentGame.players).forEach(playerId => {
            updates[`games/${gameId}/players/${playerId}/powerUpsUsed`] = {};
        });

        updates[`games/${gameId}/state`] = GameState.Writing;
        updates[`games/${gameId}/round`] = currentGame.round + 1;
        updates[`games/${gameId}/currentReaction`] = REACTION_IMAGES[Math.floor(Math.random() * REACTION_IMAGES.length)];
        updates[`games/${gameId}/submissions`] = {};
        updates[`games/${gameId}/voters`] = {};
        updates[`games/${gameId}/winnerId`] = null;
        updates[`games/${gameId}/isTie`] = false;
        await update(ref(db), updates);
        setCaption('');
    }, [gameId]);

    const startGame = useCallback(async (initialGame: Game) => {
        if (!gameId) return;
        
        const updates: any = {};
        let players = initialGame.players || {};
        let playerCount = Object.keys(players).length;
        const minPlayers = 3;

        if (playerCount < minPlayers) {
            const botsToAdd = minPlayers - playerCount;
            for (let i = 0; i < botsToAdd; i++) {
                const botId = `bot_${Date.now()}_${i}`;
                const bot: Player = {
                    uid: botId,
                    name: BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)],
                    avatar: STORE_AVATARS[Math.floor(Math.random() * STORE_AVATARS.length)].id,
                    isBot: true, isHost: false, score: 0, powerUpsUsed: {}
                };
                updates[`games/${gameId}/players/${botId}`] = bot;
            }
        }
    
        updates[`games/${gameId}/state`] = GameState.Writing;
        updates[`games/${gameId}/round`] = 1;
        updates[`games/${gameId}/currentReaction`] = REACTION_IMAGES[Math.floor(Math.random() * REACTION_IMAGES.length)];
        updates[`games/${gameId}/submissions`] = {};
        updates[`games/${gameId}/voters`] = {};
        updates[`games/${gameId}/winnerId`] = null;
        updates[`games/${gameId}/isTie`] = false;
    
        await update(ref(db), updates);
    }, [gameId]);

    // Host-driven game loop timer
    useEffect(() => {
        if (!isHost || !game || !gameId) return;

        if (gameLoopTimerRef.current) clearTimeout(gameLoopTimerRef.current);

        switch (game.state) {
            case GameState.Waiting:
                const playerCount = Object.keys(game.players || {}).length;
                if (playerCount >= 6) {
                    startGame(game);
                } else if (!game.isPrivate && playerCount > 0) {
                     gameLoopTimerRef.current = setTimeout(() => startGame(game), 15000);
                }
                break;

            case GameState.Writing:
                const humanPlayersW = Object.values(game.players).filter(p => !p.isBot);
                const allHumansSubmitted = humanPlayersW.every(p => game.submissions?.[p.uid]);
                if (allHumansSubmitted && humanPlayersW.length > 0) {
                    transitionToVoting();
                } else {
                    gameLoopTimerRef.current = setTimeout(transitionToVoting, 60000);
                }
                break;

            case GameState.Voting:
                const humanPlayersV = Object.values(game.players).filter(p => !p.isBot);
                const allHumansVoted = humanPlayersV.every(p => game.voters?.[p.uid]);
                 if (allHumansVoted && humanPlayersV.length > 0) {
                    transitionToResults();
                } else {
                    gameLoopTimerRef.current = setTimeout(transitionToResults, 20000);
                }
                break;
            
            case GameState.Results:
                gameLoopTimerRef.current = setTimeout(startNextRound, 8000);
                break;
        }

        return () => {
            if (gameLoopTimerRef.current) clearTimeout(gameLoopTimerRef.current);
        };
    }, [game, isHost, gameId, startGame, transitionToVoting, transitionToResults, startNextRound]);

    // --- PLAYER ACTIONS ---

    const submitCaption = async () => {
        if (!gameId || !user || !caption.trim() || !playerData) return;
        const submissionRef = ref(db, `games/${gameId}/submissions/${user.uid}`);
        const newSubmission: Submission = { 
            playerId: user.uid, 
            playerName: playerData.name,
            playerAvatar: playerData.avatar,
            caption: caption.trim(),
            votes: []
        };
        await set(submissionRef, newSubmission);
    };

    const handleUsePowerUp = async (powerUp: 'aiAssist' | 'addVote' | 'doubleCoins') => {
        if (!playerData || !user || !gameId || !playerInGame) return;
        const costs = { aiAssist: 3, addVote: 2, doubleCoins: 3 };
        
        if(playerData.ownedPowerUps[powerUp] <= 0) {
            alert("لا تملك أداة المساعدة هذه!");
            return;
        }
        if(playerData.coins < costs[powerUp]) {
            alert("لا تملك كوينز كافية لاستخدام هذه الميزة!");
            return;
        }

        if (powerUp === 'aiAssist' && hasUsedAIAssist) return;
        if (powerUp === 'addVote' && playerInGame.powerUpsUsed?.addVote) return;
        if (powerUp === 'doubleCoins' && playerInGame.powerUpsUsed?.doubleCoins) return;

        const userRef = ref(db, `users/${user.uid}`);
        const gamePlayerRef = ref(db, `games/${gameId}/players/${user.uid}/powerUpsUsed`);

        try {
            const currentData = (await get(userRef)).val() as PlayerData;
            await update(userRef, {
                coins: currentData.coins - costs[powerUp],
                ownedPowerUps: {
                    ...currentData.ownedPowerUps,
                    [powerUp]: currentData.ownedPowerUps[powerUp] - 1
                }
            });

            if (powerUp === 'aiAssist') {
                setHasUsedAIAssist(true);
                setCaption("...جاري الكتابة بواسطة الذكاء الاصطناعي");
                const newCaption = await getAICaption();
                setCaption(newCaption);
            } else {
                const currentPowerUps = (await get(gamePlayerRef)).val() || {};
                await update(gamePlayerRef, { ...currentPowerUps, [powerUp]: true });
            }
        } catch (e) {
            console.error("Failed to use power-up", e);
            alert("حدث خطأ ما.");
        }
    };
    
    const handleVote = async (submissionPlayerId: string) => {
        if (!gameId || !user || game?.voters?.[user.uid]) return;
        
        const updates: any = {};
        const currentVotes = game?.submissions?.[submissionPlayerId]?.votes || [];
        updates[`games/${gameId}/submissions/${submissionPlayerId}/votes`] = [...currentVotes, user.uid];
        updates[`games/${gameId}/voters/${user.uid}`] = true;
        
        await update(ref(db), updates);
    };

    // --- RENDER LOGIC ---

    if (loading) return <div className="flex flex-col h-screen"><Header /><div className="flex-grow flex items-center justify-center"><LoadingSpinner /></div></div>;
    if (error) return <div className="flex flex-col h-screen"><Header /><div className="flex-grow flex items-center justify-center text-2xl text-red-400">{error}</div></div>;
    if (!game) return <div className="flex flex-col h-screen"><Header /><div className="flex-grow flex items-center justify-center">لم يتم العثور على اللعبة.</div></div>;

    const playersList = Object.values(game.players || {});
    const submissionsList = Object.values(game.submissions || []);
    const winner = game.winnerId ? game.players[game.winnerId] : null;
    const winningSubmission = game.winnerId ? game.submissions[game.winnerId] : null;

    const renderGameContent = () => {
        switch (game.state) {
            case GameState.Waiting:
                return (
                    <div>
                        <h2 className="text-3xl font-bold mb-4">في انتظار اللاعبين...</h2>
                        {!game.isPrivate && <p className="mb-2 text-lg">سيبدأ اللعب عند اكتمال العدد أو بعد 15 ثانية.</p>}
                        <p className="mb-6">كود الغرفة: <span className="font-mono bg-secondary p-2 rounded">{game.id}</span></p>
                        {isHost && <Button onClick={() => startGame(game)} disabled={playersList.length < 1}>ابدأ اللعبة الآن</Button>}
                    </div>
                );
            case GameState.Writing:
                return (
                    <div className="w-full flex flex-col items-center">
                        <div className="text-4xl font-bold text-yellow-300 mb-3">⏱️ {timeLeft}</div>
                        <img src={game.currentReaction} alt="Reaction" className="max-w-xs h-auto rounded-lg mb-4 shadow-lg"/>
                        <p className="text-2xl font-bold mb-4">اكتب أظرف تعليق!</p>
                        <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="تعليقك هنا..." className="w-full max-w-lg p-3 text-xl rounded-lg text-gray-800" rows={2} disabled={!!game.submissions?.[user?.uid || '']}/>
                        <Button onClick={submitCaption} className="mt-4 text-xl px-8" disabled={!caption.trim() || !!game.submissions?.[user?.uid || '']}>
                            {game.submissions?.[user?.uid || ''] ? 'تم الإرسال' : 'أرسل'}
                        </Button>
                        <div className="flex flex-wrap justify-center gap-2 mt-4">
                            {/* FIX: Use `hasUsedAIAssist` state to determine button text and fix incorrect property access. */}
                            <Button onClick={() => handleUsePowerUp('aiAssist')} variant="secondary" className="text-sm" disabled={hasUsedAIAssist || !!game.submissions?.[user?.uid || ''] || (playerData?.ownedPowerUps?.aiAssist || 0) <= 0}>
                                {hasUsedAIAssist ? 'تم' : 'مساعدة AI (💰3)'}
                            </Button>
                            <Button onClick={() => handleUsePowerUp('addVote')} variant="secondary" className="text-sm" disabled={!!playerInGame?.powerUpsUsed?.addVote || !!game.submissions?.[user?.uid || ''] || (playerData?.ownedPowerUps?.addVote || 0) <= 0}>
                                {playerInGame?.powerUpsUsed?.addVote ? 'تم' : '+1 صوت (💰2)'}
                            </Button>
                            <Button onClick={() => handleUsePowerUp('doubleCoins')} variant="secondary" className="text-sm" disabled={!!playerInGame?.powerUpsUsed?.doubleCoins || !!game.submissions?.[user?.uid || ''] || (playerData?.ownedPowerUps?.doubleCoins || 0) <= 0}>
                                 {playerInGame?.powerUpsUsed?.doubleCoins ? 'تم' : 'دبل كوينز (💰3)'}
                            </Button>
                        </div>
                    </div>
                );
            case GameState.Voting:
                return (
                    <div className="w-full flex flex-col items-center">
                        <div className="text-4xl font-bold text-yellow-300 mb-3">⏱️ {timeLeft}</div>
                        <img src={game.currentReaction} alt="Reaction" className="max-w-xs h-auto rounded-lg mb-4 shadow-lg"/>
                        <h2 className="text-3xl font-bold mb-4">صوّت لأفضل تعليق!</h2>
                        {game?.voters?.[user?.uid || ''] ? <p>شكرًا لك! في انتظار باقي اللاعبين...</p> : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
                                {submissionsList.filter(s => s.playerId !== user?.uid).map(s => (
                                    <Button key={s.playerId} onClick={() => handleVote(s.playerId)} className="text-lg p-4 h-full whitespace-normal">
                                        {s.caption}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case GameState.Results:
                 return (
                    <div className="w-full flex flex-col items-center text-center">
                       <h2 className="text-4xl font-bold mb-4">النتائج!</h2>
                        {game.isTie ? (
                            <p className="text-3xl font-bold text-yellow-300">تعادل! لا يوجد فائز هذه الجولة.</p>
                        ) : winner && winningSubmission ? (
                           <>
                               <p className="text-xl">الفائز هو</p>
                               <div className="flex items-center gap-3 my-3">
                                   <span className="text-4xl">{winner.avatar}</span>
                                   <span className="text-3xl font-bold">{winner.name}</span>
                               </div>
                               <div className="bg-secondary p-4 rounded-lg my-4">
                                   <p className="text-2xl font-bold">"{winningSubmission.caption}"</p>
                               </div>
                               <p className="text-lg text-yellow-300">حصل على {game.players[winner.uid]?.powerUpsUsed?.doubleCoins ? '10' : '5'} كوينز!</p>
                           </>
                       ) : <p>لا يوجد فائز هذه الجولة.</p>}
                        <p className="mt-6">الجولة التالية ستبدأ قريبًا...</p>
                    </div>
                );
            default:
                return <LoadingSpinner/>
        }
    }

    return (
        <div className="flex flex-col min-h-screen" style={{direction: 'rtl'}}>
            <Header />
            <main className="container mx-auto p-4 flex-grow flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-grow">
                    <div className="md:col-span-1 bg-black bg-opacity-20 p-4 rounded-lg order-2 md:order-1 h-fit">
                        <h2 className="text-2xl font-bold mb-4 border-b-2 pb-2">اللاعبون ({playersList.length})</h2>
                        <ul className="space-y-3">
                            {playersList.map(p => (
                                <li key={p.uid} className={`flex items-center gap-3 bg-black bg-opacity-20 p-2 rounded transition-all duration-300 ${game.winnerId === p.uid ? 'bg-yellow-500 ring-2 ring-yellow-300' : ''}`}>
                                    <span className="text-3xl">{p.avatar}</span>
                                    <span className="font-semibold">{p.name} {p.uid === user?.uid ? '(أنت)' : ''} {p.isHost ? '👑': ''}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-3 bg-black bg-opacity-20 p-6 rounded-lg flex flex-col items-center justify-center order-1 md:order-2">
                        {renderGameContent()}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default GameRoom;