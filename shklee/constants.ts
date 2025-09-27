
import { StoreItem } from './types';

export const REACTION_IMAGES: string[] = [
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_1.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_3.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_8.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_2.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_5.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_12.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_11.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_4.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_1.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_8.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_11.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_10.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_9.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_16.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_14.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_13.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_20.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_19.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_18.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_17.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_24.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_23.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_25.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_29.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arab-memes/sticker_2.png?91acfa46cd7ae6c53c542e12bc5ed82f",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/arabic-reactions-started-pack-1/sticker_9.png?fedd3e4bf6ce2116e94cc1b398c2c02d",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_4.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_6.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_5.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_12.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_18.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_19.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-pack-3/sticker_23.webp?cf7c75222502d3518bf9c0be01d10773",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/cat-memes/sticker_9.png?b22ea88a842dfa959a4f37a45c86a933",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/cat-memes/sticker_8.png?b22ea88a842dfa959a4f37a45c86a933",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/memes-58/sticker_4.png?ef0dd2ae9fa11dd14b3bb122bef4d463",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/memes-58/sticker_5.png?ef0dd2ae9fa11dd14b3bb122bef4d463",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/dogs-and-cats-memes/sticker_15.webp?c5ad58a11f7cae0d264bbecebcead1a9",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/meme-italianissimi/sticker_8.png?b9bd40985d25752c847367af8370bcf2",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/very-nice/sticker_8.png?641aeee37d581cc36832471ddb52405a",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/twitch-memes-1/sticker_2.png?5101defb63a55ee3a7a789b368533009",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/peak-memes-2/sticker_3.webp?24e1c2703f14aa28820295766c0f3eb4",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/peak-memes-2/sticker_10.webp?24e1c2703f14aa28820295766c0f3eb4",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/peak-memes-2/sticker_27.webp?24e1c2703f14aa28820295766c0f3eb4",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/peak-emojis-meme/sticker_6.webp?1e751f51026387a1c01b649be6710a38",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/johan-memes-v2/sticker_11.webp?3cdd738a804a69b96b72a6d0f5702dc2",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/johan-memes-v2/sticker_3.webp?3cdd738a804a69b96b72a6d0f5702dc2",
    "https://s3.getstickerpack.com/storage/uploads/sticker-pack/johan-memes-v2/sticker_30.webp?3cdd738a804a69b96b72a6d0f5702dc2"
];

export const BOT_NAMES: string[] = [
  'خالد الذكي', 'نورة الضاحكة', 'سعيد السريع', 'فطوم الفطينة', 'جاسم الجريء', 
  'علي المبرمج', 'ريم الرهيبة', 'بدر البطل', 'شوق الشقية'
];

export const STORE_AVATARS: StoreItem[] = [
    { id: '😎', name: '😎', price: 80 }, { id: '🤩', name: '🤩', price: 100 }, 
    { id: '🐱', name: '🐱', price: 120 }, { id: '🐶', name: '🐶', price: 150 }, 
    { id: '🐰', name: '🐰', price: 200 }, { id: '🦊', name: '🦊', price: 250 }, 
    { id: '🐼', name: '🐼', price: 300 }, { id: '🐵', name: '🐵', price: 350 }, 
    { id: '🐯', name: '🐯', price: 400 }, { id: '🦁', name: '🦁', price: 450 }, 
    { id: '🐸', name: '🐸', price: 500 }, { id: '🦉', name: '🦉', price: 550 }, 
    { id: '🐍', name: '🐍', price: 600 }, { id: '🐢', name: '🐢', price: 650 }, 
    { id: '🦄', name: '🦄', price: 700 }, { id: '🐉', name: '🐉', price: 750 }, 
    { id: '🐲', name: '🐲', price: 800 }, { id: '👻', name: '👻', price: 850 }, 
    { id: '☠️', name: '☠️', price: 900 }, { id: '🤖', name: '🤖', price: 1000 }, 
    { id: '👽', name: '👽', price: 1100 }, { id: '🧟', name: '🧟', price: 1200 }, 
    { id: '🧛', name: '🧛', price: 1300 }, { id: '🧙', name: '🧙', price: 1400 }, 
    { id: '🧝', name: '🧝', price: 1500 }, { id: '🧞', name: '🧞', price: 1600 }, 
    { id: '🧚', name: '🧚', price: 1700 }, { id: '🦸', name: '🦸', price: 1800 }, 
    { id: '🦹', name: '🦹', price: 1900 }, { id: '🥷', name: '🥷', price: 2000 }, 
    { id: '👨‍🚀', name: '👨‍🚀', price: 2200 }, { id: '🧑‍✈️', name: '🧑‍✈️', price: 2400 }, 
    { id: '👑', name: '👑', price: 2600 }, { id: '👸', name: '👸', price: 2800 }, 
    { id: '🤴', name: '🤴', price: 3000 }, { id: '🦸‍♂️', name: '🦸‍♂️', price: 3200 }, 
    { id: '🦸‍♀️', name: '🦸‍♀️', price: 3500 }, { id: '🧑‍🎤', name: '🧑‍🎤', price: 3800 }, 
    { id: '🎭', name: '🎭', price: 4000 }, { id: '🤡', name: '🤡', price: 4200 }, 
    { id: '👹', name: '👹', price: 4500 }, { id: '👺', name: '👺', price: 5000 }, 
    { id: '😈', name: '😈', price: 5500 }, { id: '😇', name: '😇', price: 6000 }, 
    { id: '💀', name: '💀', price: 7000 }, { id: '🔥', name: '🔥', price: 8000 }, 
    { id: '❄️', name: '❄️', price: 9000 }, { id: '⚡', name: '⚡', price: 9500 }, 
    { id: '🌟', name: '🌟', price: 10000 }
];

export const STORE_SOUNDS: StoreItem[] = [
    { id: 'clap_small', name: 'تصفيق صغير', price: 50 },
    { id: 'whistle', name: 'صافرة', price: 80 },
    { id: 'short_tone', name: 'نغمة قصيرة', price: 100 },
    { id: 'drum_hit', name: 'طبل واحد', price: 120 },
    { id: 'funny_laugh', name: 'ضحكة مرحة', price: 150 },
    { id: 'win_bell', name: 'جرس فوز', price: 200 },
    { id: 'victory_whistle', name: 'صفير انتصار', price: 250 },
    // A few more examples
    { id: 'fire_effect', name: 'مؤثر ناري', price: 300 },
    { id: 'ice_effect', name: 'مؤثر جليدي', price: 350 },
    { id: 'laser_sound', name: 'صوت ليزر', price: 400 },
    { id: 'yes_sound', name: 'صوت "Yes!"', price: 450 },
    { id: 'woohoo_sound', name: 'صوت "Woohoo!"', price: 500 },
    { id: 'epic_melody', name: 'نغمة ملحمة كبرى', price: 10000 }
];

export const STORE_POWERUPS: StoreItem[] = [
    { id: 'doubleCoins', name: 'دبل كوينز عند الفوز ×2', price: 3 },
    { id: 'aiAssist', name: 'مساعدة في كتابة تعليق من الذكاء الاصطناعي', price: 3 },
    { id: 'addVote', name: 'إضافة +1 صوت إلى تعليقك', price: 2 }
];

export const CLICK_SOUND_URL = 'data:audio/mpeg;base64,SUQzBAAAAAABEVRYWFgAAAAtAAADY29tbWVudABCaWdTb3VuZEJhbmsuY29tIC8gUmVjb3JkZWQgQnkgUHJvZHVjdGlvbiBHZWFyLmNvbQBUTEVOAAAAAAAgtgAAAADVptQsAAAAA/gAAAAA+gEAIiAEgBoxweaY2N/v2+TSs/gAPQPAAIgVBAe/5W3f+t2/7f/yI/gAIAAAAAACADQAiAAAQAAAAACh3wAABMwAAAACFv/7AAAAgACABoAAAAIAYCAAAAACgAAAAgAABgGAAEoAAAAIAAAAAAAAABQAAAGAAAAAEA///8DAAAAQAD/AAAAGgAAAAgAAAMAAAAAAAIAAAQBAAABQAAAAIAACAEAAABAAAAAAADAEAAABAAAAAQAAA4AAAAAABwhAAYBAAABQAAAAIAA4QAAAwEAAAEAAAAAAAQAAAAAAAAAAgAAAIAAAAAAAEAAA8AAAAAAAwBAAABAQAAAQAAAAAAAgAABAAAAAAAAAIAAgADAAAAAABAAAAcAAAAGAAAACAAAAAgAAAAAABgAAAwAAAAgAAAADAAAAAAAIAAD/AAAAAAD/wEAA/+gYAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAAAEyAwAAAAAABASAJAwAABwABwAAAAAABwAAAAAAAAABwAAAAAFAAAAPwAAAAAABgAAAAIAAAAAAAABAAAAAQAAAAAAAABgAAAAAQAAAAAAAABAAAAAAQAAAAAAAAYAAAAIAAAAAAAABgAAAAgAAAD8AAAAAAAAYAAEAADAAAAD+AAAA/AAAAAEAAAAA';
