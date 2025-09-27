export interface PlayerData {
  uid: string;
  name: string;
  avatar: string;
  coins: number;
  ownedAvatars: string[];
  ownedSounds: string[];
  ownedPowerUps: {
    doubleCoins: number;
    aiAssist: number;
    addVote: number;
  };
}

export interface StoreItem {
  id: string;
  name: string;
  price: number;
}

export enum GameMode {
  Online,
  Private,
}

export enum GameState {
    Waiting,
    Writing,
    Voting,
    Results,
}

export interface Player {
    uid: string;
    name: string;
    avatar: string;
    isBot: boolean;
    isHost: boolean;
    score: number;
    powerUpsUsed?: {
      addVote?: boolean;
      doubleCoins?: boolean;
    }
}

export interface Submission {
    playerId: string;
    playerName: string;
    playerAvatar: string;
    caption: string;
    votes: string[]; // array of playerIds who voted
}

export interface Game {
    id: string;
    hostId: string;
    players: Record<string, Player>;
    state: GameState;
    round: number;
    currentReaction: string;
    submissions: Record<string, Submission>;
    timer: number;
    createdAt: number;
    isPrivate: boolean;
    voters: Record<string, boolean>; // Tracks player UIDs who have voted this round
    winnerId?: string | null; // UID of the winner of the last round
    isTie?: boolean; // New field for ties
}