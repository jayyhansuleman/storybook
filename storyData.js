// storyData.js
const storyMeta = {
    title: {
        ur: "دنیا کی پہلی تتلی",
        en: "The World's First Butterfly"
    },
    author: {
        ur: "غلام عباس",
        en: "Ghulam Abbas"
    }
};
 
const scenes = [{
        id: 1,
        image: "assets/images/scene01.webp",
        audio: {
            ur: "assets/audio/ur/scene01.mp3",
            en: "assets/audio/en/scene01.mp3"
        },
        duration: {
            en: 20.14,
            ur: 23.12
        },
        beatStarts: {
            en: [0, 6.5, 14.5],
            ur: [0, 7.0, 15.5]
        },
        sfx: "sfx_chime",
        beats: [{
                ur: "یہ کہانی اس زمانے کی ہے جب یہ دنیا صرف پھولوں سے بھری پڑی تھی۔",
                en: "This story is from a time when the whole world was filled only with flowers."
            },
            {
                ur: "آدم زاد کا نشان تک نہ تھا۔ چرند تھے نہ پرند۔ ہاں ہر طرف باغ ہی باغ نظر آتے تھے۔",
                en: "There were no people yet, and no animals or birds. Everywhere you looked, there were gardens."
            },
            {
                ur: "ان باغوں میں بسنے والی خوب صورت پریاں رنگ برنگ پھولوں کے گھر بنا کر رہا کرتی تھیں۔",
                en: "And lovely fairies lived there in little houses made of colorful flowers."
            }
        ],
        cues: [{
                type: "fx",
                name: "fairiesFloat",
                beat: 1,
                delayMs: 500
            },
            {
                type: "fx",
                name: "grassSway",
                beat: 2,
                delayMs: 400
            }
        ]
    },
    {
        id: 2,
        image: "assets/images/scene02.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        audio: {
            ur: "assets/audio/ur/scene02.mp3",
            en: "assets/audio/en/scene02.mp3"
        },
        duration: {
            en: 18.29,
            ur: 16.88
        },
        beatStarts: {
            en: [0, 4.5, 14.0],
            ur: [0, 4.5, 9.8]
        },
        sfx: "sfx_soft_wind",
        beats: [{
                ur: "ایک باغ میں ایک بہت نازک پھول اُگا ہوا تھا۔",
                en: "In one garden grew a very delicate flower."
            },
            {
                ur: "لاجوردی، سُرخ، سیاه، زرد اِتنے رنگ اُس میں تھے۔",
                en: "It had so many colors—lapis blue, red, dark plum, and yellow."
            },
            {
                ur: "وہ نہایت ہی حسین پھول تھا، مگر پھر بھی وہ خوش نہ تھا۔",
                en: "It was the most beautiful flower, yet it was not happy."
            }
        ],
        cues: [{
            type: "fx",
            name: "flowerDroop",
            beat: 3,
            delayMs: 350
        }]
    },
    {
        id: 3,
        image: "assets/images/scene03.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        audio: {
            ur: "assets/audio/ur/scene03.mp3",
            en: "assets/audio/en/scene03.mp3"
        },
        duration: {
            en: 21.86,
            ur: 25.34
        },
        beatStarts: {
            en: [0, 5.0, 10.5, 18.0],
            ur: [0, 4.7, 13.4, 21.9]
        },
        sfx: "sfx_morning_sun",
        beats: [{
                ur: "صبح کے وقت جب باغ میں بھینی بھینی ہوا چلتی۔",
                en: "Every morning a soft breeze blew through the garden."
            },
            {
                ur: "سورج کی سنہری دُھوپ میں آس پاس کے پھول خوش ہو ہو کر ایک دوسرے سے ہنسی مذاق کی باتیں کرتے،",
                en: "In the golden sunlight, the nearby flowers laughed and chatted happily,"
            },
            {
                ur: "لیکن یہ خوب صورت اور نرم و نازک پھول چپ چاپ اپنا سر جھکائے کسی گھری سوچ میں ڈوبا رہتا۔",
                en: "but this gentle, lovely flower stayed quiet with its head bowed, lost in deep thought."
            },
            {
                ur: "جیسے وہ کسی بہت بڑے رنج میں ہو۔",
                en: "as if carrying a very big sorrow."
            }
        ],
        cues: [{
                type: "fx",
                name: "sunSpin",
                beat: 1,
                delayMs: 300
            },
            {
                type: "fx",
                name: "flowersHappySway",
                beat: 2,
                delayMs: 300
            },
            {
                type: "fx",
                name: "flowerDroop",
                beat: 3,
                delayMs: 500
            }
        ]
    },
    {
        id: 4,
        image: "assets/images/scene0405.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        audio: {
            ur: "assets/audio/ur/scene04.mp3",
            en: "assets/audio/en/scene04.mp3"
        },
        duration: {
            en: 10.87,
            ur: 10.03
        },
        beatStarts: {
            en: [0, 5.0, 6.7],
            ur: [0, 4.0, 7.5]
        },
        sfx: "sfx_soft_wind",
        beats: [{
                ur: "اس کے ساتھی پھول اُس کو بہت سمجھاتے،",
                en: "His flower friends tried hard to comfort him,"
            },
            {
                ur: "اس کا دُکھ معلوم کرنے کی کوشش کرتے،",
                en: "and tried to find out what was wrong,"
            },
            {
                ur: "لیکن وہ خاموش ہی رہتا۔",
                en: "but he stayed completely silent."
            }
        ],
        cues: [{
            type: "fx",
            name: "flowerTurnAway",
            beat: 3,
            delayMs: 250
        }]
    },
    {
        id: 5,
        image: "assets/images/scene0405.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        fairySprites: ["assets/sprites/fairy_a.webp", "assets/sprites/fairy_b.webp"],
        fairyBehavior: "enter",
        audio: {
            ur: "assets/audio/ur/scene05.mp3",
            en: "assets/audio/en/scene05.mp3"
        },
        duration: {
            en: 21.21,
            ur: 30.56
        },
        beatStarts: {
            en: [0, 5.0, 9.0, 14.5],
            ur: [0, 8.0, 15.5, 21.5]
        },
        beats: [{
                ur: "پھر ایک دن ایک خوب صورت پری کا اُس باغ میں سے گزر ہوا۔",
                en: "Then one day a lovely fairy passed through the garden."
            },
            {
                ur: "اُس نے دیکھا کہ باغ میں ہر طرف پھولوں کی بہار ہے۔ رنگ برنگ پھول خوشی سے جھوم رہے ہیں۔",
                en: "She saw flowers blooming everywhere, dancing with joy."
            },
            {
                ur: "لیکن ایک بہت ہی خوب صورت پھول سر جھکائے اُداس اُداس ہے کسی سے بات ہی نہیں کرتا۔",
                en: "But one beautiful flower stood with its head bowed, sad and silent."
            },
            {
                ur: "وہ خوب صورت پری اس کے پاس آئی اور مسکراتے ہوئے کہنے لگی: ”تم کیوں اداس ہو؟“",
                en: "The lovely fairy came close, smiled, and asked: “Why are you sad?”"
            }
        ],
        cues: [{
                type: "sfx",
                name: "sfx_fairy_shimmer",
                beat: 1,
                delayMs: 300
            },
            {
                type: "fx",
                name: "fairyEnter",
                beat: 1,
                delayMs: 500
            },
            {
                type: "fx",
                name: "grassSway",
                beat: 2,
                delayMs: 400
            }
        ]
    },
    {
        id: 6,
        image: "assets/images/scene06.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        fairySprites: ["assets/sprites/fairy_a.webp", "assets/sprites/fairy_b.webp"],
        fairyBehavior: "hover",
        audio: {
            ur: "assets/audio/ur/scene06.mp3",
            en: "assets/audio/en/scene06.mp3"
        },
        duration: {
            en: 28.5,
            ur: 38.5
        },
        beatStarts: {
            en: [0, 8.0, 18.5],
            ur: [0, 8.2, 22.4]
        },
        beats: [{
                ur: "پھول نے بڑی حسرت سے پری کی طرف دیکھا اور کوئی جواب نہ دیا، بلکہ سر کو اور بھی جھکا لیا۔",
                en: "The flower looked at the fairy with deep longing, gave no answer, and bowed even lower."
            },
            {
                ur: "پری نے پھر کہا: ”پیارے پھول! مجھے بتاؤ، تمھیں کیا دُکھ ہے۔ تم کیوں اتنے اداس ہو۔ اگر میرے بس کی بات ہوئی تو میں تمھاری ضرور مدد کروں گی۔“",
                en: "The fairy said again: “Dear flower, tell me what hurts you. If it is in my power, I will surely help you.”"
            },
            {
                ur: "پھول نے ایک سرد آہ بھر کر کہا: ”ہاں مُجھے دُکھ ہے، بہت بڑا دُکھ ہے، جس کی وجہ سے میں اداس ہوں مگر میری مدد بھی کوئی نہیں کر سکتا۔“",
                en: "With a cold sigh, the flower replied: “Yes, I have a sorrow—a very big one—but no one can help me.”"
            }
        ],
        cues: [{
                type: "fx",
                name: "flowerDroopDeep",
                beat: 1,
                delayMs: 1000
            },
            {
                type: "fx",
                name: "sighPuff",
                beat: 3,
                delayMs: 600
            },
            {
                type: "sfx",
                name: "sfx_sigh",
                beat: 3,
                delayMs: 600
            }
        ]
    },
    {
        id: 7,
        image: "assets/images/scene0709.webp",
        flowerSprites: ["assets/sprites/flower_a.webp"],
        fairySprites: ["assets/sprites/fairy_a.webp", "assets/sprites/fairy_b.webp"],
        fairyBehavior: "hover",
        audio: {
            ur: "assets/audio/ur/scene07.mp3",
            en: "assets/audio/en/scene07.mp3"
        },
        duration: {
            en: 17.84,
            ur: 23.75
        },
        beatStarts: {
            en: [0, 8.0, 14.0],
            ur: [0, 10.2, 18.8]
        },
        sfx: "sfx_magic_sparkle",
        beats: [{
                ur: "پری نے جواب دیا: ”جب تک تم یہ نہیں بتاؤ گے کہ تمھیں کیا دکھ ہے، کوئی بھی تمھاری مدد نہیں کر سکتا۔",
                en: "The fairy replied: “No one can help until you tell us what the trouble is."
            },
            {
                ur: "کہو کہو، اگر مجھ سے نہ ہو سکا، تو ہماری ملکہ ضرور تمھاری تمنا پوری کر دے گی۔",
                en: "Tell me—if I cannot do it, our Queen will surely grant your wish."
            },
            {
                ur: "دنیا میں کوئی بھی بات اُس کی طاقت سے باہر نہیں۔“",
                en: "Nothing in the world is beyond her power.”"
            }
        ],
        cues: [{
                type: "fx",
                name: "fairyPointUp",
                beat: 2,
                delayMs: 500
            },
            {
                type: "fx",
                name: "starGlow",
                beat: 2,
                delayMs: 1100
            }
        ]
    },
    {
        id: 8,
        skyFrames: {
            a: "assets/images/scene08a.webp",
            b: "assets/images/scene08b.webp"
        },
        flowerSprites: [
            "assets/sprites/flower_a.webp",
            "assets/sprites/flower_b.webp"
        ],
        audio: {
            ur: "assets/audio/ur/scene08.mp3",
            en: "assets/audio/en/scene08.mp3"
        },
        duration: {
            en: 15.26,
            ur: 18.83
        },
        beatStarts: {
            en: [0, 5.25, 9.5],
            ur: [0, 5.0, 11.0]
        },
        sfx: "sfx_night_transition",
        beats: [{
                ur: "پھول نے کہا: ”میں سارا دن سورج کی طرف تکتا رہتا ہوں۔",
                en: "The flower said: “All day long I stare at the sun."
            },
            {
                ur: "اور جب رات ہوتی ہے تو دوسرے پھولوں کی طرح میں سو نہیں سکتا۔",
                en: "And when night comes, I cannot sleep like the other flowers."
            },
            {
                ur: "ہاں میں نیلے آسمان، چاندی کے جیسے چاند اور جھلملاتے ہوئے ستاروں کو دیکھتا رہتا ہوں۔“",
                en: "I keep looking at the blue sky, the silvery moon, and the twinkling stars.”"
            }
        ],
        cues: [{
                type: "fx",
                name: "flowerSwap",
                beat: 1,
                delayMs: 100
            },
            {
                type: "fx",
                name: "dayNightShift",
                beat: 1,
                delayMs: 100
            }
        ]
    },
    {
        id: 9,
        image: "assets/images/scene0709.webp",
        flowerSprites: ["assets/sprites/flower_a.webp", "assets/sprites/flower_b.webp"],
        fairySprites: ["assets/sprites/fairy_a.webp", "assets/sprites/fairy_b.webp"],
        fairyBehavior: "hover",
        audio: {
            ur: "assets/audio/ur/scene09.mp3",
            en: "assets/audio/en/scene09.mp3"
        },
        duration: {
            en: 34.04,
            ur: 40.39
        },
        beatStarts: {
            en: [0, 7.8, 13.5, 17.5, 30.0],
            ur: [0, 7.5, 14.3, 18.5, 35.0]
        },
        sfx: "sfx_wind_gust",
        beats: [{
                ur: "پری نے جواب دیا: ”افسوس یہ بات تو ہماری ملکہ کے اختیار میں بھی نہیں ہے۔“",
                en: "The fairy answered sadly: “Alas, even that is not in our Queen’s power.”"
            },
            {
                ur: "پھول نے کہا: ”ہاں، میں جانتا ہوں۔ یہ کسی کے اختیار میں نہیں ہے۔",
                en: "The flower said: “Yes, I know. It is in no one’s power."
            },
            {
                ur: "لیکن میں یہاں کھڑا کھڑا تھک گیا ہوں۔",
                en: "But I am tired of standing here."
            },
            {
                ur: "اگر میں ہوا میں اُڑنے لگ جاؤں تو چاند تاروں اور سُورج کے قریب پہنچ جاؤں جنھیں میں بڑی حسرت سے دیکھتا رہتا ہوں۔ اور پھر شاید میرے دل میں کوئی رنج نہ رہے۔“",
                en: "If only I could fly into the air and reach near the moon, the stars, and the sun that I long for—then perhaps my sorrow would fade away.”"
            },
            {
                ur: "پری نے ملکہ سے کہنے کا وعدہ کیا اور وہاں سے روانہ ہو گئی۔",
                en: "The fairy promised to speak to the Queen and flew away."
            }
        ],
        cues: [{
                type: "fx",
                name: "flowerSwap",
                beat: 4,
                delayMs: 700
            },
            {
                type: "fx",
                name: "flowerReachUp",
                beat: 4,
                delayMs: 700
            },
            {
                type: "sfx",
                name: "sfx_fairy_shimmer",
                beat: 5,
                delayMs: 300
            },
            {
                type: "fx",
                name: "fairyLeave",
                beat: 5,
                delayMs: 400
            }
        ]
    },
    {
        id: 10,
        image: "assets/images/scene1011.webp",
        flowerSprites: ["assets/sprites/flower_a.webp", "assets/sprites/flower_b.webp",
            "assets/sprites/scene10_a.webp", "assets/sprites/scene10_b.webp", "assets/sprites/flower_c.webp"],
        queenSprites: ["assets/sprites/queen_a.webp", "assets/sprites/queen_b.webp"],
        butterflySprites: ["assets/sprites/butterfly_a.webp", "assets/sprites/butterfly_b.webp"],
 
 
 
 
        audio: {
            ur: "assets/audio/ur/scene10.mp3",
            en: "assets/audio/en/scene10.mp3"
        },
        duration: {
            en: 29.1,
            ur: 36.88
        },
        beatStarts: {
            en: [0, 9.5, 15.5, 20.0, 23.0],
            ur: [0, 12.25, 18.25, 24.5, 29.5]
        },
        sfx: "sfx_magic_kiss",
        beats: [{
                ur: "دوسرے دن ملکہ خود وہاں آگئی اور غمگین پھول کی طرف دیکھ کر مسکرانے لگی، بولی: ”کیا تمھارے دل میں اڑنے کی تمنا ہے؟",
                en: "The next day the Fairy Queen herself came. Looking at the sad flower, she smiled and said: “Do you wish to fly?"
            },
            {
                ur: "اگر اس سے تمھارا دل خوش ہو جائے تو تم ابھی اُڑنے لگ جاؤ گے۔“",
                en: "If that will make your heart happy, then fly right now.”"
            },
            {
                ur: "یہ کہتے ہی پریوں کی ملکہ نے جُھک کر پھول کو بوسہ دیا",
                en: "As she spoke, the Queen bent down and kissed the flower—"
            },
            {
                ur: "اور پھول آن کی آن میں شاخ سے جدا ہو گیا",
                en: "and in an instant, it left its stem"
            },
            {
                ur: "اور اپنی ننھی ننھی نازک پنکھڑیوں کو ہلا ہلا کر ہوا میں ادھر ادھر اڑنے لگا۔",
                en: "and began fluttering its tiny, delicate petals, flying here and there in the air!"
            }
        ],
        cues: [
    {
        type: "fx",
        name: "queenDescend",
        beat: 1,
        delayMs: 500
    },
    {
        type: "sfx",
        name: "sfx_fairy_shimmer",
        beat: 1,
        delayMs: 500
    },
    {
        type: "fx",
        name: "flowerSwap",
        beat: 2,
        delayMs: 200
    },
    {
        type: "fx",
        name: "kissSparkleBurst",
        beat: 3,
        delayMs: 400
    },
    {
        type: "fx",
        name: "goldenTransformation",
        beat: 3,
        delayMs: 400
    },
    {
        type: "fx",
        name: "flowerMorphStart",
        beat: 3,
        delayMs: 700
    },
    {
        type: "fx",
        name: "flowerLiftsOff",
        beat: 4,
        delayMs: 250
    },
    {
        type: "fx",
        name: "butterflyWingsFlap",
        beat: 5,
        delayMs: 120
    }
]
    },
    {
        id: 11,
        image: "assets/images/scene1011.webp",
 
        flowerSprites: ["assets/sprites/flower_c.webp"],
        fairySprites: ["assets/sprites/fairy_a.webp", "assets/sprites/fairy_b.webp"],
        fairyBehavior: "hover",
        queenSprites: ["assets/sprites/queen_a.webp", "assets/sprites/queen_b.webp"],
        butterflySprites: [
            "assets/sprites/butterfly_a.webp",
            "assets/sprites/butterfly_b.webp"
        ],
        // Scene 11
 
 
        audio: {
            ur: "assets/audio/ur/scene11.mp3",
            en: "assets/audio/en/scene11.mp3"
        },
        duration: {
            en: 6.4,
            ur: 5.41
        },
        beatStarts: {
            en: [0],
            ur: [0]
        },
        sfx: "sfx_finale_chime",
        beats: [{
            ur: "پیارے بچو! یہ دنیا کی سب سے پہلی تتلی تھی۔",
            en: "Dear children, this was the very first butterfly in the whole world!"
        }],
        cues: [{
                type: "fx",
                name: "butterflySoarLoop",
                beat: 1,
                delayMs: 300
            },
            {
                type: "fx",
                name: "fairiesAndFlowersCheer",
                beat: 1,
                delayMs: 800
            }
        ]
    }
];
 
/* ---- Sprite layout, in % of the 16:9 stage (measured from the artwork) ---- */
const LAYOUT = {
    flower:    { x: "49%",   y: "56%", width: "27%" },
    fairy:     { x: "34.5%", y: "48%", width: "20%", mirror: true }, // faces the flower
    queen:     { x: "37.5%", y: "54%", width: "46%", zIndex: 8 },
    butterfly: { x: "55%",   y: "32%", width: "22%", zIndex: 9 }
};
// Lines up each flower image on the same patch of soil.
// ax, ay = soil point inside the image (%), scale = size relative to flower_a.
const FLOWER_ANCHORS = {
    flower_a:  { ax: 62, ay: 92, scale: 1 },
    flower_b:  { ax: 47, ay: 97, scale: 0.82 },
    flower_c:  { ax: 50, ay: 90, scale: 0.68 },
    scene10_a: { ax: 41, ay: 97, scale: 0.84 },
    scene10_b: { ax: 43, ay: 96, scale: 0.92 }
};
scenes.forEach((s) => {
    if (s.flowerSprites) s.flowerConfig = LAYOUT.flower;
    if (s.fairySprites) s.fairyConfig = LAYOUT.fairy;
    if (s.queenSprites) s.queenConfig = LAYOUT.queen;
    if (s.butterflySprites) s.butterflyConfig = LAYOUT.butterfly;
});
 
// Scene 11: the queen stays where she was in scene 10; the fairy moves to the right.
const finale = scenes.find((s) => s.id === 11);
finale.queenSprites = ["assets/sprites/queen_a.webp", "assets/sprites/queen_b.webp"];
finale.queenConfig = LAYOUT.queen;
finale.queenPresent = true; // visible from the start, no descent
finale.fairyConfig = { x: "64%", y: "54%", width: "20%", mirror: false };
 