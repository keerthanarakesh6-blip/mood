const moods = {
    'Happy': { quote: "Keep spreading the joy!", color: 'happy' },
    'Tired': { quote: "It's okay to take a break.", color: 'tired' },
    'Creative': { 
        quote: "Create something beautiful today.", // [cite: 16]
        color: 'creative' 
    },
    'Chill': { quote: "Just go with the flow.", color: 'chill' },
    'Sad': { quote: "This too shall pass.", color: 'sad' },
    'Motivated': { quote: "You can achieve anything!", color: 'motivated' }
};

function updateMood(moodName) {
    const mood = moods[moodName];
    
    // Update background color 
    document.body.className = mood.color;
    
    // Update text and quote [cite: 8]
    document.getElementById('current-mood').innerText = `Feeling ${moodName}`;
    document.getElementById('quote').innerText = mood.quote;

    // Add to history 
    const historyList = document.getElementById('history-list');
    const entry = document.createElement('li');
    entry.innerText = `${new Date().toLocaleTimeString()}: ${moodName}`;
    historyList.prepend(entry);
}