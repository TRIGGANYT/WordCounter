const startRecordingButton = document.querySelector('.startRecordingButton');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
let isRecording = false;
let text = '';
const sortButton = document.getElementById('sortButton');
let isAscending = false;

recognition.lang = 'de-DE';
recognition.interimResults = false;
recognition.continuous = true;

startRecordingButton.addEventListener('click', () => {
    if (isRecording==false) {
        recognition.start();
        isRecording = true;
        startRecordingButton.classList.add('recording');
    }
    else {
        recognition.stop();
        isRecording = false;
        startRecordingButton.classList.remove('recording');
    }
});

recognition.onresult = (event) => {
    for (let i = event.resultIndex; i < event.results.length; i++) {
        text += event.results[i][0].transcript + ' ';
    }
}

recognition.onend = () => {
    const result = analyseText(text);
    displayResults(result);
};

function analyseText(text) {
    const words = text.toLowerCase().match(/\p{L}+/gu);
    const wordCounts = {};

    if (words) {
        words.forEach(word => {
            if (wordCounts[word]) {
                wordCounts[word]++;
            } 
            else {
                wordCounts[word] = 1;
            }
        });
    }
    return wordCounts;
}

function displayResults(wordCounts) {
    const table = document.getElementById('tableBody');
    table.innerHTML = '';

    for (const [word, count] of Object.entries(wordCounts)) {
        const row = document.createElement('tr');

        const wordCell = document.createElement('td');
        wordCell.textContent = word;

        const cellCount = document.createElement('td');
        cellCount.textContent = count;

        row.appendChild(wordCell);
        row.appendChild(cellCount);
        table.appendChild(row);
    }
}

sortButton.addEventListener('click', () => {
    isAscending = !isAscending;
    sortTableByCount(isAscending);

    const icon = sortButton.querySelector('i');
    
    if (isAscending) {
        icon.className = 'fa-solid fa-arrow-up-1-9';
    } else {
        icon.className = 'fa-solid fa-arrow-down-1-9';
    }
});

function sortTableByCount(ascending = true) {
    const tableBody = document.getElementById('tableBody');
    const rows = Array.from(tableBody.querySelectorAll('tr'));

    rows.sort((a, b) => {
        const countA = parseInt(a.querySelector('td:nth-child(2)').textContent);
        const countB = parseInt(b.querySelector('td:nth-child(2)').textContent);
        return ascending ? countA - countB : countB - countA;
    });
    
    rows.forEach(row => tableBody.appendChild(row));
}