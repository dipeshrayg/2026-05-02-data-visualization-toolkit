let canvas;
let selectedFunction = 'sine';
let amplitude = 1;
let frequency = 1;
let phase = 0;
let animationPaused = false;
let noGraphMessage = false;
function setup() {
    const canvasContainer = document.getElementById('canvas-wrapper');
    canvas = createCanvas(canvasContainer.offsetWidth, 400);
    canvas.parent('canvas-wrapper');
    canvas.touchStarted(() => false);
    createControls();
    draw();
}
function draw() {
    if (animationPaused) return;
    background(240);
    drawGrid();
    if (amplitude === 0 || (selectedFunction === 'tangent' && frequency === 0)) {
        if (!noGraphMessage) {
            noLoop();
            noGraphMessage = true;
            displayNoGraphMessage();
        }
        return;
    } else {
        noGraphMessage = false;
        loop();
    }
    stroke(0, 100, 200);
    strokeWeight(2);
    noFill();
    beginShape();
    for (let x = 0; x < width; x++) {
        let t = map(x, 0, width, 0, TWO_PI);
        let y;
        switch (selectedFunction) {
            case 'sine':
                y = sin(frequency * t + phase) * amplitude;
                break;
            case 'cosine':
                y = cos(frequency * t + phase) * amplitude;
                break;
            case 'tangent':
                const tangentValue = tan(frequency * t + phase);
                if (abs(tangentValue) > 10) {
                    endShape();
                    beginShape();
                    continue;
                }
                y = tangentValue * amplitude;
                break;
            default:
                y = 0;
        }
        const yMapped = map(y, -5, 5, height, 0);
        vertex(x, yMapped);
    }
    endShape();
}
function drawGrid() {
    stroke(200);
    strokeWeight(1);
    for (let y = 0; y <= height; y += 40) {
        line(0, y, width, y);
    }
    for (let x = 0; x <= width; x += 40) {
        line(x, 0, x, height);
    }
    stroke(0);
    strokeWeight(2);
    line(0, height / 2, width, height / 2);
    line(width / 2, 0, width / 2, height);
}
function createControls() {
    const functionSelect = document.getElementById('function-select');
    const amplitudeSlider = document.getElementById('amplitude-slider');
    const frequencySlider = document.getElementById('frequency-slider');
    const phaseSlider = document.getElementById('phase-slider');
    const randomizeButton = document.getElementById('randomize-button');
    const resetButton = document.getElementById('reset-button');
    const playPauseButton = document.getElementById('play-pause-button');
    functionSelect.addEventListener('change', (e) => {
        selectedFunction = e.target.value;
        updateFunction();
        displayFeedback('Function updated to: ' + selectedFunction);
    });
    amplitudeSlider.addEventListener('input', (e) => {
        amplitude = parseFloat(e.target.value);
        updateFunction();
        displayFeedback('Amplitude: ' + amplitude.toFixed(1));
    });
    frequencySlider.addEventListener('input', (e) => {
        frequency = parseFloat(e.target.value);
        updateFunction();
        displayFeedback('Frequency: ' + frequency.toFixed(1));
    });
    phaseSlider.addEventListener('input', (e) => {
        phase = parseFloat(e.target.value);
        updateFunction();
        displayFeedback('Phase: ' + phase.toFixed(2));
    });
    randomizeButton.addEventListener('click', () => {
        amplitude = random(0.5, 5).toFixed(1);
        frequency = random(0.5, 10).toFixed(1);
        phase = random(0, TWO_PI).toFixed(2);
        amplitudeSlider.value = amplitude;
        frequencySlider.value = frequency;
        phaseSlider.value = phase;
        updateFunction();
    });
    resetButton.addEventListener('click', () => {
        amplitude = 1;
        frequency = 1;
        phase = 0;
        amplitudeSlider.value = 1;
        frequencySlider.value = 1;
        phaseSlider.value = 0;
        updateFunction();
        displayFeedback('Parameters reset to default.');
    });
    playPauseButton.addEventListener('click', () => {
        animationPaused = !animationPaused;
        playPauseButton.innerText = animationPaused ? 'Play' : 'Pause';
        if (!animationPaused) redraw();
    });
}
function updateFunction() {
    clearNoGraphMessage();
    redraw();
}
function displayNoGraphMessage() {
    const canvasContainer = document.getElementById('canvas-wrapper');
    const message = document.createElement('div');
    message.id = 'no-graph-message';
    message.innerText = 'No graph to display. Adjust parameters to visualize the function.';
    message.style.position = 'absolute';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.color = '#333';
    message.style.fontSize = '1.2rem';
    message.style.textAlign = 'center';
    message.style.background = 'rgba(255, 255, 255, 0.8)';
    message.style.padding = '10px';
    message.style.borderRadius = '5px';
    canvasContainer.appendChild(message);
}
function clearNoGraphMessage() {
    const message = document.getElementById('no-graph-message');
    if (message) {
        message.remove();
    }
}
function displayFeedback(message) {
    const feedback = document.getElementById('feedback');
    if (!feedback) {
        const controlDiv = document.getElementById('controls');
        const feedbackElement = document.createElement('div');
        feedbackElement.id = 'feedback';
        feedbackElement.style.marginTop = '10px';
        feedbackElement.style.color = '#064663';
        feedbackElement.style.fontSize = '0.9rem';
        feedbackElement.style.fontWeight = 'bold';
        controlDiv.appendChild(feedbackElement);
    }
    document.getElementById('feedback').innerText = message;
}
function windowResized() {
    const canvasContainer = document.getElementById('canvas-wrapper');
    const newWidth = constrain(canvasContainer.offsetWidth, 300, 1200);
    const newHeight = constrain(400, 300, 600);
    resizeCanvas(newWidth, newHeight);
}