// Sample data for captions and songs
const sampleCaptions = {
    Happy: [
        "Living my best life, one smile at a time ✨",
        "Good vibes only! 🌟",
        "Happiness looks good on me 😊",
        "Sunshine mixed with a little hurricane ☀️",
        "Collecting moments, not things 📸"
    ],
    Sad: [
        "Sometimes you need the rain to appreciate the sunshine 🌧️",
        "Finding beauty in the quiet moments 🤍",
        "Even storms pass, and so will this 💙",
        "Healing isn't linear, but it's worth it 🌱",
        "In the depth of winter, I found an invincible summer ❄️"
    ],
    Romantic: [
        "Love is in the details 💕",
        "Every love story is beautiful, but ours is my favorite ❤️",
        "With you, every moment feels like magic ✨",
        "You are my today and all of my tomorrows 💖",
        "In a sea of people, my eyes will always search for you 👀"
    ],
    Chill: [
        "Taking it slow and enjoying the journey 🌊",
        "Just vibing with life 🌸",
        "Peace, love, and good energy only ☮️",
        "Finding my zen in the chaos 🧘‍♀️",
        "Life is better when you're laughing 😌"
    ],
    Party: [
        "Dance like nobody's watching! 🎉",
        "Making memories that will last forever 🥳",
        "Life's a party, and I'm here for it! 🎊",
        "Good times and crazy friends make the best memories 🍾",
        "Tonight we are young, so let's set the world on fire 🔥"
    ],
    Motivational: [
        "Every step forward is progress 💪",
        "Dream big, work hard, stay focused ⭐",
        "The only way is up from here 🚀",
        "Believe you can and you're halfway there 🌟",
        "Success is not final, failure is not fatal 💯"
    ],
    Nostalgic: [
        "Those were the days 📷",
        "Memory lane never gets old 🛤️",
        "Some moments are just too beautiful to forget ✨",
        "Time flies, but memories last forever ⏰",
        "Missing the good old days 🌅"
    ],
    Adventurous: [
        "Adventure awaits! 🗺️",
        "Life begins at the end of your comfort zone 🏔️",
        "Wanderlust and city dust 🌍",
        "Adventure is out there, go find it! 🧭",
        "Not all who wander are lost 🚶‍♀️"
    ],
    Peaceful: [
        "Finding peace in the simple things 🕊️",
        "Serenity is not freedom from the storm 🌊",
        "Inner peace begins the moment you choose not to react 🧘",
        "Breathe in peace, breathe out stress 🌿",
        "Quiet moments, loud thoughts 💭"
    ],
    Energetic: [
        "Energy is life's most precious resource ⚡",
        "Powered by positive vibes! 🔋",
        "High energy, higher dreams 🚀",
        "Unstoppable energy, unlimited possibilities 💥",
        "Radiating good vibes only! ✨"
    ]
};

const sampleSongs = {
    English: {
        Happy: [
            { title: "Good as Hell", artist: "Lizzo" },
            { title: "Can't Stop the Feeling", artist: "Justin Timberlake" },
            { title: "Happy", artist: "Pharrell Williams" },
            { title: "Walking on Sunshine", artist: "Katrina and the Waves" },
            { title: "I Gotta Feeling", artist: "The Black Eyed Peas" }
        ],
        Sad: [
            { title: "Someone Like You", artist: "Adele" },
            { title: "Fix You", artist: "Coldplay" },
            { title: "Hurt", artist: "Johnny Cash" },
            { title: "Mad World", artist: "Gary Jules" },
            { title: "The Sound of Silence", artist: "Simon & Garfunkel" }
        ],
        Romantic: [
            { title: "Perfect", artist: "Ed Sheeran" },
            { title: "All of Me", artist: "John Legend" },
            { title: "Thinking Out Loud", artist: "Ed Sheeran" },
            { title: "A Thousand Years", artist: "Christina Perri" },
            { title: "Make You Feel My Love", artist: "Bob Dylan" }
        ],
        Chill: [
            { title: "Breathe Me", artist: "Sia" },
            { title: "The Night We Met", artist: "Lord Huron" },
            { title: "Skinny Love", artist: "Bon Iver" },
            { title: "Holocene", artist: "Bon Iver" },
            { title: "Mad About You", artist: "Sting" }
        ],
        Party: [
            { title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars" },
            { title: "Dance Monkey", artist: "Tones and I" },
            { title: "Blinding Lights", artist: "The Weeknd" },
            { title: "Levitating", artist: "Dua Lipa" },
            { title: "Don't Stop Me Now", artist: "Queen" }
        ],
        Motivational: [
            { title: "Stronger", artist: "Kelly Clarkson" },
            { title: "Eye of the Tiger", artist: "Survivor" },
            { title: "Don't Stop Believin'", artist: "Journey" },
            { title: "Fight Song", artist: "Rachel Platten" },
            { title: "Roar", artist: "Katy Perry" }
        ]
    },
    Hindi: {
        Happy: [
            { title: "Kal Ho Naa Ho", artist: "Sonu Nigam" },
            { title: "Nagada Sang Dhol", artist: "Shreya Ghoshal" },
            { title: "Gallan Goodiyaan", artist: "Yash Narvekar" },
            { title: "Bom Diggy Diggy", artist: "Zack Knight" },
            { title: "Kala Chashma", artist: "Amar Arshi" }
        ],
        Sad: [
            { title: "Tum Hi Ho", artist: "Arijit Singh" },
            { title: "Ae Dil Hai Mushkil", artist: "Arijit Singh" },
            { title: "Jeene Laga Hoon", artist: "Atif Aslam" },
            { title: "Raabta", artist: "Arijit Singh" },
            { title: "Hamari Adhuri Kahani", artist: "Arijit Singh" }
        ],
        Romantic: [
            { title: "Tere Nama", artist: "Udit Narayan" },
            { title: "Gerua", artist: "Arijit Singh" },
            { title: "Baatein Ye Kabhi Na", artist: "Arijit Singh" },
            { title: "Pehla Nasha", artist: "Udit Narayan" },
            { title: "Tum Se Hi", artist: "Mohit Chauhan" }
        ],
        Chill: [
            { title: "Kun Faya Kun", artist: "A.R. Rahman" },
            { title: "Malang", artist: "Arijit Singh" },
            { title: "Tum Se Hi", artist: "Mohit Chauhan" },
            { title: "Ilahi", artist: "Arijit Singh" },
            { title: "Phir Le Aya Dil", artist: "Arijit Singh" }
        ],
        Party: [
            { title: "Jai Ho", artist: "A.R. Rahman" },
            { title: "Nagada Sang Dhol", artist: "Shreya Ghoshal" },
            { title: "Gallan Goodiyaan", artist: "Yash Narvekar" },
            { title: "Malhari", artist: "Vishal Dadlani" },
            { title: "Tattad Tattad", artist: "Arijit Singh" }
        ],
        Motivational: [
            { title: "Jai Ho", artist: "A.R. Rahman" },
            { title: "Chak De India", artist: "Sukhwinder Singh" },
            { title: "Sultan", artist: "Rahat Fateh Ali Khan" },
            { title: "Dangal", artist: "Daler Mehndi" },
            { title: "Zinda", artist: "Shankar Mahadevan" }
        ]
    },
    Malayalam: {
        Happy: [
            { title: "Kand Kand Poochendu", artist: "Vijay Yesudas, Sithara Krishnakumar" },
            { title: "Ilakozhiye", artist: "Haricharan, Shweta Mohan" },
            { title: "Ponnavani Varavaay", artist: "KS Chithra, Sooraj Santhosh" },
            { title: "Parudeesa", artist: "Benny Dayal, Kapil Kapilan" },
            { title: "Thirike", artist: "Sithara Krishnakumar, Sooraj Santhosh" }
        ],
        Sad: [
            { title: "Mazhaye Mazhaye", artist: "Karthik, Shreya Ghoshal" },
            { title: "Kaathirunnu Kaathirunnu", artist: "Shreya Ghoshal" },
            { title: "Uyire Uyire", artist: "Vishnu Vijay" },
            { title: "Enthe Innum Vanneela", artist: "Vijay Yesudas" },
            { title: "Manassin Madiyile", artist: "KS Harisankar" }
        ],
        Romantic: [
            { title: "Parayuvaan", artist: "Sid Sriram, Neha Nair" },
            { title: "Malare", artist: "Vijay Yesudas" },
            { title: "Aaradhike ", artist: "Sooraj Santhosh, Madhuvanthi Narayan" },
            { title: "Vennilave", artist: "KS Harisankar" },
            { title: "Minnal", artist: "Sid Sriram" }
        ],
        Chill: [
            { title: "Pavizha Mazha", artist: "KS Harisankar" },
            { title: "Muthuchippi Poloru", artist: "Sachin Warrier" },
            { title: "Kudukku ", artist: "Vineeth Sreenivasan, Shaan Rahman" },
            { title: "Mazhanila", artist: "Haricharan" },
            { title: "Azhake", artist: "Kapil Kapilan" }
        ],
        Party: [
            { title: "Jimikki Kammal", artist: "Vineeth Sreenivasan, Renjith Unni" },
            { title: "Kalippu", artist: "Rajesh Murugesan, Shabareesh Varma" },
            { title: "Aadu Ponmayile", artist: "Athul Narinar, Bindu Chelakkara" },
            { title: "Pistah", artist: "Shabareesh Varma" },
            { title: "Thaka Theyy", artist: "ASinghrijit" }
        ],
        Motivational: [
            { title: "Nenjile Nee", artist: "Karthik" },
            { title: "Ashakoshale", artist: "Vineeth Sreenivasan" },
            { title: "Theruvinte Mon", artist: "Vedan" },
            { title: "Onakka Munthiri", artist: "Divya Vineeth" },
            { title: "Chila Chila", artist: "Prithviraj & Chorus" }
        ],

    },
};

// DOM Elements
const photoInput = document.getElementById('photoInput');
const photoUploadArea = document.getElementById('photoUploadArea');
const uploadPlaceholder = document.getElementById('uploadPlaceholder');
const photoPreview = document.getElementById('photoPreview');
const previewImage = document.getElementById('previewImage');
const ageInput = document.getElementById('ageInput');
const moodSelect = document.getElementById('moodSelect');
const languageSelect = document.getElementById('languageSelect');
const generateBtn = document.getElementById('generateBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const resultsSection = document.getElementById('resultsSection');
const captionText = document.getElementById('captionText');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const resultPhoto = document.getElementById('resultPhoto');
const copyBtn = document.getElementById('copyBtn');
const copyIcon = document.getElementById('copyIcon');
const copyText = document.getElementById('copyText');

// State
let uploadedPhoto = null;
let isGenerating = false;

// Event Listeners
photoInput.addEventListener('change', handlePhotoUpload);
photoUploadArea.addEventListener('click', () => photoInput.click());
ageInput.addEventListener('input', validateForm);
moodSelect.addEventListener('change', validateForm);
languageSelect.addEventListener('change', validateForm);
generateBtn.addEventListener('click', generateResults);
copyBtn.addEventListener('click', copyCaption);

// Functions
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            uploadedPhoto = e.target.result;
            previewImage.src = uploadedPhoto;
            uploadPlaceholder.style.display = 'none';
            photoPreview.classList.add('active');
            validateForm();
        };
        reader.readAsDataURL(file);
    }
}

function validateForm() {
    const isValid = uploadedPhoto && 
                   ageInput.value.trim() !== '' && 
                   moodSelect.value !== '' && 
                   languageSelect.value !== '';
    
    generateBtn.disabled = !isValid;
}

async function generateResults() {
    if (isGenerating) return;
    
    isGenerating = true;
    generateBtn.classList.add('loading');
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Get random caption and song
    const mood = moodSelect.value;
    const language = languageSelect.value;
    
    const captions = sampleCaptions[mood] || sampleCaptions.Happy;
    const songs = sampleSongs[language]?.[mood] || sampleSongs.English[mood] || sampleSongs.English.Happy;
    
    const randomCaption = captions[Math.floor(Math.random() * captions.length)];
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    
    // Display results
    captionText.textContent = `"${randomCaption}"`;
    songTitle.textContent = randomSong.title;
    songArtist.textContent = `by ${randomSong.artist}`;
    resultPhoto.src = uploadedPhoto;
    
    // Show results with animation
    setTimeout(() => {
        resultsSection.classList.add('show');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    
    isGenerating = false;
    generateBtn.classList.remove('loading');
}

function copyCaption() {
    const caption = captionText.textContent.replace(/"/g, '');
    
    navigator.clipboard.writeText(caption).then(() => {
        copyBtn.classList.add('copied');
        copyIcon.className = 'fas fa-check';
        copyText.textContent = 'Copied!';
        
        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyIcon.className = 'fas fa-copy';
            copyText.textContent = 'Copy Caption';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
}

// Initialize
validateForm();