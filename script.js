const lyrics = [
    { text: "[pink]ABOUT YOU[/pink] - THE 1975", endPause: 2500, nextPause: 500 },
    { text: "I Know A [pink]Place[/pink]", delays: [4000, 300, 300, 300], endPause: 2500, nextPause: 1150 },
    { text: "It's Somewhere I Go", delays: [450, 450, 350, 450], endPause: 100, nextPause: 50 },
    { text: "When I Need To Remember", delays: [450, 300, 500, 300, 500], endPause: 900, nextPause: 50 },
    { text: "[pink]Your Face[/pink]", delays: [850, 750], endPause: 1750, nextPause: 500 },
    { text: "We Get [pink]Married[/pink]", delays: [250, 250, 700], endPause: 1850, nextPause: 1200 },
    { text: "In Our Heads", delays: [750, 750, 750], endPause: 2000, nextPause: 1000 },
    { text: "Something To Do", delays: [400, 400, 550], endPause: 200, nextPause: 100 },
    { text: "While We Try To Recall", delays: [400, 300, 500, 350, 500], endPause: 150, nextPause: 100 },
    { text: "How We Met", delays: [550, 700, 850], endPause: 2000, nextPause: 1000 },
    { text: "Do You Think I Have [cyan]Forgotten?[/cyan]", delays: [250, 250, 700, 350, 400, 600], endPause: 1550, nextPause: 500 },
    { text: "Do You Think I Have [cyan]Forgotten?[/cyan]", delays: [250, 250, 700, 350, 400, 600], endPause: 1550, nextPause: 500 },
    { text: "Do You Think I Have [cyan]Forgotten[/cyan]", delays: [250, 250, 700, 350, 400, 600], endPause: 1500, nextPause: 500 },
    { text: "[pink]About You[/pink]", delays: [850, 750], endPause: 2500, nextPause: 500 }
];

const display = document.getElementById('lyric-display');
let lineIndex = 0;

function parseLineWords(rawText) {
    const parts = rawText.split(/(\[\w+\].*?\[\/\w+\])/g);
    const words = [];
    for (const part of parts) {
        if (!part) continue;
        const tagMatch = part.match(/^\[(\w+)\]([\s\S]*?)\[\/\1\]$/);
        if (tagMatch) {
            const color = tagMatch[1];
            const innerWords = tagMatch[2].trim().split(/\s+/);
            for (const w of innerWords) {
                if (w) words.push({ text: w, color: color });
            }
        } else {
            const normalWords = part.trim().split(/\s+/);
            for (const w of normalWords) {
                if (w) words.push({ text: w, color: null });
            }
        }
    }
    return words;
}

function createWordSpan(wordObj) {
    const span = document.createElement('span');
    span.className = 'word' + (wordObj.color ? ` highlight-${wordObj.color}` : '');
    span.textContent = wordObj.text;
    return span;
}

function processLine() {
    if (lineIndex >= lyrics.length) {
        display.innerHTML = '<span class="word visible highlight-pink" style="font-size: 3vw;">@_jvst.k</span>';
        return;
    }

    const currentLine = lyrics[lineIndex];
    const words = parseLineWords(currentLine.text);
    const endPause = currentLine.endPause || 2000;
    const nextPause = currentLine.nextPause || 500;

    display.innerHTML = '';

    if (currentLine.delays && Array.isArray(currentLine.delays)) {
        let wordIdx = 0;
        function typeNextWord() {
            if (wordIdx < words.length) {
                const span = createWordSpan(words[wordIdx]);
                display.appendChild(span);
                setTimeout(() => span.classList.add('visible'), 50);
                wordIdx++;
                const delay = currentLine.delays[wordIdx - 1] || 300;
                setTimeout(typeNextWord, delay);
            } else {
                setTimeout(finishLine, endPause);
            }
        }
        typeNextWord();
    } else {
        words.forEach(wordObj => {
            const span = createWordSpan(wordObj);
            display.appendChild(span);
        });
        setTimeout(() => display.querySelectorAll('.word').forEach(w => w.classList.add('visible')), 50);
        setTimeout(finishLine, endPause);
    }

    function finishLine() {
        display.innerHTML = '';
        lineIndex++;
        setTimeout(processLine, nextPause);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(processLine, 1500);
});
