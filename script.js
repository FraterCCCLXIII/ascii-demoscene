// --- Configuration and Core Setup ---
const asciiOutput = document.getElementById('ascii-output');
const mainContainer = document.getElementById('main-container');
const controlsLabel = document.getElementById('controls-label');

// Dynamic grid dimensions
let WIDTH = 0; 
let HEIGHT = 0;

// Estimated character dimensions based on font-size: 10px and typical monospace metrics (6px wide)
const CHAR_WIDTH_PX = 6;
const CHAR_HEIGHT_PX = 10;

// Character buffers
let grid = [];      // Stores the actual character
let colorGrid = []; // Stores the color string for that character position 

// Characters for density mapping (low density to high density)
const DENSITY_CHARS = ' .:-=+*#%@';
const DENSITY_MAX = DENSITY_CHARS.length - 1;

let currentScene = 'Cube'; // Default to the cube scene
let animationFrameId = null;
let lastTime = 0;

// Dynamic scale for 3D projection
let cubeScale = 1;

// Scene 3: Matrix Rain variables
const MATRIX_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+{}[]';
const matrixDrops = [];

// Scene 4 & 9: 3D Mountain / Topo Flow variables
let mountainHeightmap = []; 
let mountainAngleX = Math.PI / 4; 
let mountainAngleY = -Math.PI / 4; 
const MOUNTAIN_MAP_SIZE = 64; 
const MOUNTAIN_SCALE_FACTOR = 20;

// Scene 5: Sparkline variables
const NUM_SPARKLINES = 5;
let sparklineData = [];

// Scene 13: Loading Animation variables
const LOADING_COUNT = 15;
const LOADING_SIZE = 3; // Character size for each loading dot
let loadingTime = 0;

// Scene 6: Voxel World variables
const WORLD_SIZE = 16;
let voxelWorld = [];
let playerPos = [WORLD_SIZE / 2, 8, WORLD_SIZE / 2];
const MAX_RAY_DIST = 20;
const MAX_FOG_DENSITY = 10;
let useComplexShading = false; 

const BLOCK_CHARS_SIMPLE = { 1: ['"', ',', '/', 'o'], 2: ['-', '_', '=', '`'], 3: ['#', '%', '@', '*'], 0: [' '], };
const BLOCK_CHARS_COMPLEX = {
    1: { top: ['.', ':', 'o', 'O'], side: ['"', '.', ',', '`'] }, 
    2: { top: ['=', '~', '#', '$'], side: ['-', '|', ':', '.'] }, 
    3: { top: ['%', '&', '@', 'W'], side: ['#', '*', 'o', '8'] }, 
    0: { top: [' '], side: [' '] }
};

let voxelYaw = 0; 
let voxelPitch = 0; 
const MOUSE_SENSITIVITY = 0.005; 
let mouseMoveListener = null; 

// Scene 7 & 8: Glitch Art Constants
const GLITCH_COLORS = ['#F87171', '#FB923C', '#FACC15', '#4ADE80', '#22D3EE', '#D946EF', '#EC4899', '#14B8A6'];
const GLITCH_CHARACTERS = ['█', '▓', '▒', '░', '/', '\\', '|', '-', '+', '=', '>', '<', '§', '%', '#', '$', '@', '&', 'Æ', '¿', '`', '~', '°'];

// Scene 10: Color Pulse Map Variables
const PULSE_COLORS = ['#1E40AF', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE', '#1E40AF'];

// Scene 11: Matrix Terrain Flow Variables
const MATRIX_TERRAIN_COLORS = ['#33FF66', '#00CC33', '#009922', '#000000'];
const MATRIX_BODY_CHARS = ['A', '5', '8', 'L', '£', '#', '*', ':', '.'];


// Scene 13: Pulse Field Variables
let pulseFieldTime = 0;
const PULSE_FIELD_COLORS = ['#FF0080', '#8000FF', '#0080FF', '#00FF80', '#FF8000', '#80FF00'];
const PULSE_FIELD_CHARS = ['●', '○', '◐', '◑', '◒', '◓', '◔', '◕'];

// Scene 14: Particle Storm Variables
let particles = [];
const PARTICLE_CHARS = ['*', '+', '×', '•', '◦', '○', '●', '♦', '▲', '▼', '◄', '►'];
const PARTICLE_COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];

// Scene 15: Progress Bars Variables
let progressBars = [];
const PROGRESS_CHARS = ['█', '▓', '▒', '░', '▌', '▐', '▄', '▀'];
const PROGRESS_COLORS = ['#00FF00', '#FFFF00', '#FF8000', '#FF0000', '#8000FF', '#00FFFF'];

// Scene 16: CLI Spinners Variables
let spinnerTime = 0;
const SPINNER_FRAMES = [
    ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
    ['⠁', '⠂', '⠄', '⡀', '⢀', '⠠', '⠐', '⠈'],
    ['◐', '◓', '◑', '◒'],
    ['◴', '◷', '◶', '◵'],
    ['⣾', '⣽', '⣻', '⢿', '⡿', '⣟', '⣯', '⣷'],
    ['⠁', '⠉', '⠋', '⠓', '⠒', '⠐', '⠐', '⠒', '⠓', '⠋', '⠉', '⠁']
];

// Scene 17: Typewriter Variables
let typewriterText = '';
let typewriterIndex = 0;
let typewriterTime = 0;
const TYPEWRITER_TEXTS = [
    'Hello, World!',
    'Loading system...',
    'Initializing modules...',
    'Connecting to server...',
    'Processing data...',
    'Almost done...',
    'Complete!'
];

// Scene 18: Crystal Matrix Variables
let crystalTime = 0;
let crystalMap = [];
const CRYSTAL_COLORS = ['#E6E6FA', '#DDA0DD', '#DA70D6', '#FF69B4', '#FF1493', '#DC143C', '#B22222', '#8B0000'];
const CRYSTAL_CHARS = ['◆', '◇', '◈', '◊', '♦', '♢', '▲', '△', '▼', '▽', '◄', '►'];

// Scene 21: ASCII Torus Variables
let torusTime = 0;
let torusRotationX = 0;
let torusRotationY = 0;
let torusRotationZ = 0;
const TORUS_MAJOR_RADIUS = 11;
const TORUS_MINOR_RADIUS = 8;
const TORUS_SEGMENTS = 80;
const TORUS_RINGS = 100;
const TORUS_CHARS = ['█', '▓', '▒', '░', '▌', '▐', '▄', '▀', '●', '○', '•', '·'];
const TORUS_COLORS = ['#0033BB', '#0066FF', '#3399FF', '#66CCFF', '#99DDFF', '#CCEEFF'];


// Scene 24: Plasma Wave Variables
let plasmaFrame = 0;
const PLASMA_CHARS = " .:-=+*#%@";

// Scene 25: Vortex Tunnel Variables
let vortexFrame = 0;
const VORTEX_CHARS = " .:-=+*#%@";

// Scene 26: Sine Scroller Variables
let sineFrame = 0;
const SINE_CHARS = " .:-=+*#%@";

// Scene 27: Starfield Noise Variables
let starfieldFrame = 0;
const STARFIELD_CHARS = " .:-=+*#%@";

// Scene 28: Radial Ripples Variables
let ripplesFrame = 0;
const RIPPLES_CHARS = " .:-=+*#%@";

// Scene 29: 3D Plane Rotate Variables
let plane3dFrame = 0;
const PLANE3D_CHARS = " .:-=+*#%@";

// Scene 30: Diagonal Rain Variables
let diagonalFrame = 0;
const DIAGONAL_CHARS = " .:-=+*#%@";

// Scene 31: Wavy Bars Variables
let wavyFrame = 0;
const WAVY_CHARS = " .:-=+*#%@";

// Scene 32: Pulsing Checkers Variables
let checkerFrame = 0;
const CHECKER_CHARS = " .:-=+*#%@";

// Scene 33: Psychedelic Swirl Variables
let spiralFrame = 0;
const SPIRAL_CHARS = " .:-=+*#%@";

// Scene 34: Digital Streamfall Variables
let streamfallGrid = [];
let streamfallLastTime = -1000; // Initialize to negative to ensure first frame runs
const STREAMFALL_COLS = 70;
const STREAMFALL_ROWS = 40;
const STREAMFALL_FRAME_RATE = 10;
const STREAMFALL_FRAME_INTERVAL = 1000 / STREAMFALL_FRAME_RATE;
const STREAMFALL_COLORS = [
    'text-cyan-400',
    'text-yellow-400', 
    'text-red-500',
    'text-fuchsia-400',
    'text-orange-500',
    'text-teal-400',
    'text-white'
];
const STREAMFALL_CHARS = ['|', '/', '\\', '█', '▓', '▒', '░', ' '];

// Scene 35-84: 50 New Unique Effects Variables
let effectTime = 0;
let effectFrame = 0;

// Scene 35: Binary Rain
let binaryDrops = [];
const BINARY_CHARS = ['0', '1'];



// --- Shared Utilities ---

/**
 * Calculates grid dimensions, resizes the grid and color arrays.
 */
function resizeGrid() {
    const availableWidth = mainContainer.clientWidth;
    const availableHeight = mainContainer.clientHeight;
    
    const newWIDTH = Math.floor(availableWidth / CHAR_WIDTH_PX); 
    const newHEIGHT = Math.floor(availableHeight / CHAR_HEIGHT_PX); 

    if (newWIDTH !== WIDTH || newHEIGHT !== HEIGHT) {
        WIDTH = newWIDTH;
        HEIGHT = newHEIGHT;

        if (WIDTH < 20 || HEIGHT < 10) { 
            WIDTH = 20; 
            HEIGHT = 10;
        }
        
        const newSize = WIDTH * HEIGHT;
        grid = new Array(newSize).fill(' ');
        colorGrid = new Array(newSize).fill(null); 

        asciiOutput.style.width = `${WIDTH * CHAR_WIDTH_PX}px`;
        asciiOutput.style.height = `${HEIGHT * CHAR_HEIGHT_PX}px`;
        
        cubeScale = (Math.min(WIDTH, HEIGHT) / 2) * 0.45; 
        
        if (currentScene === 'Matrix') {
            initMatrix();
        } else if (['Mountain', 'Topoflow', 'Matrixtopo'].includes(currentScene)) {
            initTopoMap();
        } else if (currentScene === 'Sparklines') {
            initSparklines();
        } else if (currentScene === 'Digitalrain') {
            initParticleStorm();
        } else if (currentScene === 'Progress') {
            initProgressBars();
        } else if (currentScene === 'Spinner') {
            // No initialization needed for spinners
        } else if (currentScene === 'Typing') {
            initTypewriter();
        } else if (currentScene === 'Crystal') {
            initCrystalMatrix();
        } else if (currentScene === 'Torus') {
            // No initialization needed for torus
        } else if (currentScene === 'Plasma') {
            // No initialization needed for plasma
        } else if (currentScene === 'VortexTunnel') {
            // No initialization needed for vortex tunnel
        } else if (currentScene === 'Sine') {
            // No initialization needed for sine
        } else if (currentScene === 'Starfield') {
            // No initialization needed for starfield
        } else if (currentScene === 'Ripples') {
            // No initialization needed for ripples
        } else if (currentScene === 'Plane3D') {
            // No initialization needed for 3d plane
        } else if (currentScene === 'Diagonal') {
            // No initialization needed for diagonal
        } else if (currentScene === 'Wavy') {
            // No initialization needed for wavy
        } else if (currentScene === 'Checker') {
            // No initialization needed for checker
        } else if (currentScene === 'Spiral') {
            // No initialization needed for spiral
        } else if (currentScene === 'Streamfall') {
            initStreamfall();
        }
        
        switchScene(currentScene, false);
    }
}

/**
 * Clears the grid buffer.
 */
function clearGrid() {
    grid.fill(' ');
    colorGrid.fill(null);
}

/**
 * Sets a character in the grid buffer at (x, y), handling boundaries, 
 * and optionally sets an inline color.
 */
function setChar(x, y, char, color = null) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const index = yi * WIDTH + xi;
    
    if (xi >= 0 && xi < WIDTH && yi >= 0 && yi < HEIGHT) {
        grid[index] = char;
        colorGrid[index] = color;
    }
}

/**
 * Sets a character based on a 0-1 density value.
 */
function setDensity(x, y, density, color = null) {
    const densityIndex = Math.floor(density * DENSITY_MAX);
    const char = DENSITY_CHARS[Math.min(DENSITY_MAX, densityIndex)];
    setChar(x, y, char, color);
}

/**
 * Redraws the HTML <pre> element from the grid buffer, supporting inline colors.
 */
function drawGrid() {
    let output = '';
    let currentColor = null;
    let openSpan = false;

    for (let i = 0; i < grid.length; i++) {
        const char = grid[i];
        const color = colorGrid[i];
        
        if (color !== currentColor) {
            if (openSpan) {
                output += '</span>'; 
                openSpan = false;
            }
            if (color) {
                output += `<span style="color:${color}">`; 
                openSpan = true;
            }
            currentColor = color;
        }

        output += char;

        if ((i + 1) % WIDTH === 0) {
            if (openSpan) {
                output += '</span>'; 
                openSpan = false;
                currentColor = null;
            }
            output += '\n';
        }
    }
    
    asciiOutput.innerHTML = output;
}

/**
 * Draws a line between two 2D points (x0, y0) and (x1, y1).
 */
function drawLine([x0, y0], [x1, y1], char, color = null) {
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = (x0 < x1) ? 1 : -1;
    const sy = (y0 < y1) ? 1 : -1;
    let err = dx - dy;

    let x = x0;
    let y = y0;

    while (true) {
        setChar(x, y, char, color);
        if (Math.abs(x - x1) < 1 && Math.abs(y - y1) < 1) break;
        
        const e2 = 2 * err;
        if (e2 > -dy) {
            err -= dy;
            x += sx;
        }
        if (e2 < dx) {
            err += dx;
            y += sy;
        }
        if (x === x1 && y === y1) {
            setChar(x, y, char, color);
            break;
        }
    }
}

// --- Scene 1: Spinning Cube ---
const cubeVertices = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
];
const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0], 
    [4, 5], [5, 6], [6, 7], [7, 4], 
    [0, 4], [1, 5], [2, 6], [3, 7]  
];
let cubeAngleX = 0;
let cubeAngleY = 0;
const CUBE_DISTANCE = 4;

function rotateX([x, y, z], angle) {
    const newY = y * Math.cos(angle) - z * Math.sin(angle);
    const newZ = y * Math.sin(angle) + z * Math.cos(angle);
    return [x, newY, newZ];
}

function rotateY([x, y, z], angle) {
    const newX = x * Math.cos(angle) + z * Math.sin(angle);
    const newZ = -x * Math.sin(angle) + z * Math.cos(angle);
    return [newX, y, newZ];
}

function project3D([x, y, z], distance, centerOffset) {
    const factor = distance / (distance + z);
    const px = x * factor * centerOffset + WIDTH / 2;
    const py = y * factor * centerOffset + HEIGHT / 2;
    return [px, py];
}

function updateCube(time) {
    clearGrid();
    cubeAngleX = time * 0.0005;
    cubeAngleY = time * 0.0008;
    const projectedVertices = [];
    for (const vertex of cubeVertices) {
        let [x, y, z] = vertex;
        [x, y, z] = rotateX([x, y, z], cubeAngleX);
        [x, y, z] = rotateY([x, y, z], cubeAngleY);
        projectedVertices.push(project3D([x, y, z], CUBE_DISTANCE, cubeScale));
    }
    for (const [i, j] of cubeEdges) {
        drawLine(projectedVertices[i], projectedVertices[j], '#', '#00FFFF');
    }
    for (const [px, py] of projectedVertices) {
        setChar(px, py, '@', '#FF00FF');
    }
}

// --- Other Scene Logic ---


function initMatrix() {
    matrixDrops.length = 0;
    for (let i = 0; i < WIDTH; i++) {
        matrixDrops.push({
            x: i,
            y: Math.floor(Math.random() * HEIGHT * 2) - HEIGHT,
            length: Math.floor(Math.random() * (HEIGHT / 2)) + 5,
            speed: Math.random() * 0.5 + 0.5,
            charHistory: []
        });
    }
}

function updateMatrix(time) {
    const fadeChar = '.'; 
    for (let i = 0; i < grid.length; i++) {
        if (grid[i] !== ' ') {
            grid[i] = (grid[i] === fadeChar) ? ' ' : fadeChar;
            colorGrid[i] = '#006600';
        }
    }
    for (const drop of matrixDrops) {
        drop.y += drop.speed;
        if (drop.y > HEIGHT + drop.length) {
            drop.y = Math.floor(Math.random() * HEIGHT * 0.5) - HEIGHT;
            drop.length = Math.floor(Math.random() * (HEIGHT / 2)) + 5;
            drop.speed = Math.random() * 0.5 + 0.5;
            drop.charHistory = [];
        }
        const newChar = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        drop.charHistory.unshift(newChar);
        if (drop.charHistory.length > drop.length) {
            drop.charHistory.pop();
        }
        for (let i = 0; i < drop.charHistory.length; i++) {
            const charY = Math.floor(drop.y) - i;
            const char = drop.charHistory[i];
            let color = '#00FF00';
            if (i === 0) color = '#FFFFFF';
            else if (i < 3) color = '#99FF99';
            else color = '#00CC00';

            if (charY >= 0 && charY < HEIGHT) {
                setChar(drop.x, charY, char, color);
            }
        }
    }
}

function updateChaoticGlitch() {
    grid.fill(' '); 
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const charIndex = y * WIDTH + x;
            const rand = Math.random();
            if (rand < 0.5) {
                const color = GLITCH_COLORS[Math.floor(Math.random() * GLITCH_COLORS.length)];
                const char = GLITCH_CHARACTERS[Math.floor(Math.random() * GLITCH_CHARACTERS.length)];
                grid[charIndex] = char;
                colorGrid[charIndex] = color;
            } else if (rand < 0.8) {
                const color = GLITCH_COLORS[Math.floor(Math.random() * GLITCH_COLORS.length)];
                const char = (Math.random() < 0.5) ? ' ' : '█'; 
                grid[charIndex] = char;
                colorGrid[charIndex] = color;
            } else {
                const char = GLITCH_CHARACTERS[Math.floor(Math.random() * GLITCH_CHARACTERS.length)];
                grid[charIndex] = char;
                colorGrid[charIndex] = null;
            }
        }
    }
}

function updateWaveGlitch(time) {
    const baseChar = '.'; 
    grid.fill(baseChar); 
    colorGrid.fill(null);
    const waveSpeed = 0.0003;
    const waveAmplitude = 0.9; 
    const baseGlitchProb = 0.05; 
    const wavePosition = (Math.cos(time * waveSpeed) + 1) / 2 * (WIDTH + 20) - 10;
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const charIndex = y * WIDTH + x;
            const distanceToWave = Math.abs(x - wavePosition);
            const waveFactor = Math.max(0, 1 - (distanceToWave / (WIDTH * 0.15)));
            const glitchProb = baseGlitchProb + (waveFactor * waveAmplitude);
            if (Math.random() < glitchProb) {
                const rand = Math.random();
                if (rand < 0.8) {
                    const color = GLITCH_COLORS[Math.floor(Math.random() * GLITCH_COLORS.length)];
                    const char = GLITCH_CHARACTERS[Math.floor(Math.random() * GLITCH_CHARACTERS.length)];
                    grid[charIndex] = char;
                    colorGrid[charIndex] = color;
                } else {
                    const char = GLITCH_CHARACTERS[Math.floor(Math.random() * GLITCH_CHARACTERS.length)];
                    grid[charIndex] = char;
                    colorGrid[charIndex] = null;
                }
            }
        }
    }
}

// --- 3D Terrain Logic ---
function initTopoMap() {
    mountainHeightmap = [];
    for (let x = 0; x < MOUNTAIN_MAP_SIZE; x++) {
        mountainHeightmap[x] = [];
        for (let y = 0; y < MOUNTAIN_MAP_SIZE; y++) {
            const nx = x / MOUNTAIN_MAP_SIZE * 2 * Math.PI;
            const ny = y / MOUNTAIN_MAP_SIZE * 2 * Math.PI;
            const height = (
                Math.sin(nx * 5) * 0.3 +
                Math.cos(ny * 3) * 0.25 +
                Math.sin(nx * 1.5 + ny * 2) * 0.4 +
                Math.sin(nx * 0.5) * 0.15
            ) / 1.1;
            mountainHeightmap[x][y] = height; 
        }
    }
}

function projectTopo(x, y, z) {
    let [px, py, pz] = [
        (x - MOUNTAIN_MAP_SIZE / 2) * cubeScale / MOUNTAIN_SCALE_FACTOR,
        (y - MOUNTAIN_MAP_SIZE / 2) * cubeScale / MOUNTAIN_SCALE_FACTOR,
        z * cubeScale / (MOUNTAIN_SCALE_FACTOR / 2)
    ];
    [px, py, pz] = rotateX([px, py, pz], mountainAngleX);
    [px, py, pz] = rotateY([px, py, pz], mountainAngleY);
    const screenX = px + WIDTH / 2;
    const screenY = py + HEIGHT / 2;
    return [screenX, screenY, pz];
}

function updateMountain(time) {
    clearGrid();
    mountainAngleY = -Math.PI / 4 + Math.sin(time * 0.0001) * 0.2; 
    const drawPoints = [];
    for (let x = 0; x < MOUNTAIN_MAP_SIZE; x++) {
        for (let y = 0; y < MOUNTAIN_MAP_SIZE; y++) {
            const height = mountainHeightmap[x][y];
            const [px, py, pz] = projectTopo(x, y, height);
            const normalizedHeight = (height + 1) / 2; 
            drawPoints.push({ px, py, pz, normalizedHeight });
        }
    }
    drawPoints.sort((a, b) => a.pz - b.pz);
    for (const point of drawPoints) {
        setDensity(point.px, point.py, point.normalizedHeight, '#FFFFFF'); 
    }
}

function updateTopoflow(time) {
    clearGrid();
    let flowAngleY = -Math.PI / 4 + Math.cos(time * 0.0002) * 0.1;
    const flowSpeed = time * 0.0015;
    const drawPoints = [];
    for (let x = 0; x < MOUNTAIN_MAP_SIZE; x++) {
        for (let y = 0; y < MOUNTAIN_MAP_SIZE; y++) {
            const height = mountainHeightmap[x][y];
            const [px, py, pz] = projectTopo(x, y, height);
            const normalizedValue = (height + 1) / 2;
            const animationFactor = (normalizedValue * 3 + flowSpeed) % 1; 
            const densityIndex = Math.floor(animationFactor * DENSITY_MAX);
            const char = DENSITY_CHARS[Math.min(DENSITY_MAX, densityIndex)];
            const colorIndex = Math.floor(normalizedValue * 2) + 1;
            const color = ['#6EE7B7', '#34D399', '#059669', '#065F46'][colorIndex];
            drawPoints.push({ px, py, pz, char, color });
        }
    }
    drawPoints.sort((a, b) => a.pz - b.pz);
    for (const point of drawPoints) {
        setChar(point.px, point.py, point.char, point.color); 
    }
}

function updateColorPulse(time) {
    clearGrid();
    const timeFactor = time * 0.001;
    const mapScale = 0.15; 
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const height = (
                Math.sin(x * mapScale + y * mapScale + timeFactor * 0.5) * 0.5 + 
                Math.cos(x * mapScale * 0.5) * 0.5 + 
                0.5
            ) / 2;
            const baseDensityIndex = Math.floor(height * (DENSITY_MAX / 2)) + 2; 
            const baseChar = DENSITY_CHARS[Math.min(DENSITY_MAX, baseDensityIndex)];
            const pulseWave = (Math.sin(x * 0.3 + y * 0.1 - timeFactor * 3.5) + 1) / 2; 
            const colorIndex = Math.floor(pulseWave * PULSE_COLORS.length);
            const color = PULSE_COLORS[Math.min(PULSE_COLORS.length - 1, colorIndex)];
            setChar(x, y, baseChar, color); 
        }
    }
}

function updateMatrixTopoFlow(time) {
    clearGrid();
    mountainAngleY = -Math.PI / 4 + Math.sin(time * 0.0001) * 0.1;
    const flowSpeed = time * 0.0018;
    const trailLength = 0.4;
    const drawPoints = [];
    for (let x = 0; x < MOUNTAIN_MAP_SIZE; x++) {
        for (let y = 0; y < MOUNTAIN_MAP_SIZE; y++) {
            const height = mountainHeightmap[x][y];
            const [px, py, pz] = projectTopo(x, y, height);
            let flowValue = (x * 0.04 + y * 0.02 - flowSpeed) % 1; 
            if (flowValue < 0) flowValue += 1;
            const normalizedHeight = (height + 1) / 2;
            const baseDensityIndex = Math.floor(normalizedHeight * (DENSITY_MAX / 2)) + 1; 
            let char = DENSITY_CHARS[Math.min(DENSITY_MAX, baseDensityIndex)];
            let color = MATRIX_TERRAIN_COLORS[3];
            if (flowValue > trailLength) {
                const headValue = (flowValue - trailLength) / (1 - trailLength);
                if (headValue > 0.95) {
                    char = '@';
                    color = '#FFFFFF'; 
                } else if (headValue > 0.8) {
                    char = '█';
                    color = MATRIX_TERRAIN_COLORS[0]; 
                } else {
                    const charIndex = Math.floor(Math.random() * MATRIX_BODY_CHARS.length);
                    char = MATRIX_BODY_CHARS[charIndex];
                    const colorIndex = Math.floor((1 - headValue) * MATRIX_TERRAIN_COLORS.length * 0.8);
                    color = MATRIX_TERRAIN_COLORS[Math.min(MATRIX_TERRAIN_COLORS.length - 1, colorIndex)];
                }
            } else {
                const charIndex = Math.floor(Math.random() * 0.05 * MATRIX_BODY_CHARS.length); 
                if (charIndex > 0) {
                    char = MATRIX_BODY_CHARS[charIndex];
                }
            }
            drawPoints.push({ px, py, pz, char, color });
        }
    }
    drawPoints.sort((a, b) => a.pz - b.pz);
    for (const point of drawPoints) {
        setChar(point.px, point.py, point.char, point.color); 
    }
}

// --- New Creative Variations ---


// Scene 13: Pulse Field - Enhanced color pulse with field effects
function updatePulseField(time) {
    clearGrid();
    pulseFieldTime = time * 0.001;
    
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const dx = x - centerX;
            const dy = y - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const angle = Math.atan2(dy, dx);
            
            // Create pulsing field effect
            const pulse1 = Math.sin(distance * 0.1 - pulseFieldTime * 2) * 0.5 + 0.5;
            const pulse2 = Math.sin(angle * 3 + pulseFieldTime * 1.5) * 0.5 + 0.5;
            const pulse3 = Math.sin((dx + dy) * 0.05 + pulseFieldTime * 3) * 0.5 + 0.5;
            
            const combinedPulse = (pulse1 + pulse2 + pulse3) / 3;
            
            // Color based on pulse intensity and position
            const colorIndex = Math.floor(combinedPulse * PULSE_FIELD_COLORS.length);
            const color = PULSE_FIELD_COLORS[colorIndex % PULSE_FIELD_COLORS.length];
            
            // Character based on pulse intensity
            const charIndex = Math.floor(combinedPulse * PULSE_FIELD_CHARS.length);
            const char = PULSE_FIELD_CHARS[charIndex % PULSE_FIELD_CHARS.length];
            
            // Add some sparkle effect
            if (Math.random() < combinedPulse * 0.1) {
                setChar(x, y, '*', '#FFFFFF');
            } else {
                setChar(x, y, char, color);
            }
        }
    }
}

// Scene 14: Particle Storm - Dynamic particle system with physics
function initParticleStorm() {
    particles = [];
    const numParticles = Math.min(200, WIDTH * HEIGHT / 20);
    
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * WIDTH,
            y: Math.random() * HEIGHT,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            life: Math.random() * 100 + 50,
            maxLife: Math.random() * 100 + 50,
            size: Math.random() * 0.5 + 0.5,
            char: PARTICLE_CHARS[Math.floor(Math.random() * PARTICLE_CHARS.length)],
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            gravity: Math.random() * 0.01 + 0.005,
            bounce: Math.random() * 0.3 + 0.7
        });
    }
}

function updateDigitalRain(time) {
    clearGrid();
    
    const timeFactor = time * 0.001;
    const windForce = Math.sin(timeFactor * 0.5) * 0.02;
    
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        
        // Apply physics
        particle.vy += particle.gravity;
        particle.vx += windForce;
        
        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Bounce off walls
        if (particle.x < 0 || particle.x >= WIDTH) {
            particle.vx *= -particle.bounce;
            particle.x = Math.max(0, Math.min(WIDTH - 1, particle.x));
        }
        if (particle.y < 0 || particle.y >= HEIGHT) {
            particle.vy *= -particle.bounce;
            particle.y = Math.max(0, Math.min(HEIGHT - 1, particle.y));
        }
        
        // Update life
        particle.life--;
        
        // Render particle
        if (particle.life > 0) {
            const alpha = particle.life / particle.maxLife;
            const size = particle.size * alpha;
            
            // Choose character based on size
            let char = particle.char;
            if (size > 0.8) {
                char = '●';
            } else if (size > 0.6) {
                char = '○';
            } else if (size > 0.4) {
                char = '•';
            } else {
                char = '·';
            }
            
            // Render with fade effect
            if (particle.x >= 0 && particle.x < WIDTH && particle.y >= 0 && particle.y < HEIGHT) {
                setChar(particle.x, particle.y, char, particle.color);
                
                // Add trail effect
                if (alpha > 0.5) {
                    const trailX = particle.x - particle.vx * 2;
                    const trailY = particle.y - particle.vy * 2;
                    if (trailX >= 0 && trailX < WIDTH && trailY >= 0 && trailY < HEIGHT) {
                        setChar(trailX, trailY, '.', particle.color);
                    }
                }
            }
        } else {
            // Respawn particle
            particle.x = Math.random() * WIDTH;
            particle.y = Math.random() * HEIGHT;
            particle.vx = (Math.random() - 0.5) * 0.5;
            particle.vy = (Math.random() - 0.5) * 0.5;
            particle.life = particle.maxLife = Math.random() * 100 + 50;
            particle.size = Math.random() * 0.5 + 0.5;
            particle.char = PARTICLE_CHARS[Math.floor(Math.random() * PARTICLE_CHARS.length)];
            particle.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
            particle.gravity = Math.random() * 0.01 + 0.005;
            particle.bounce = Math.random() * 0.3 + 0.7;
        }
    }
    
    // Add some background stars
    for (let i = 0; i < 50; i++) {
        const x = Math.floor(Math.random() * WIDTH);
        const y = Math.floor(Math.random() * HEIGHT);
        if (Math.random() < 0.1) {
            setChar(x, y, '.', '#444444');
        }
    }
}

// --- Matrix-Inspired Animations ---

// Scene 18: Crystal Matrix - Matrix-style with crystal shapes
function initCrystalMatrix() {
    crystalMap = [];
    for (let x = 0; x < WIDTH; x++) {
        crystalMap[x] = [];
        for (let y = 0; y < HEIGHT; y++) {
            crystalMap[x][y] = {
                height: Math.sin(x * 0.03) * Math.cos(y * 0.03) * 0.4 + 
                        Math.sin(x * 0.07) * Math.cos(y * 0.07) * 0.3 +
                        Math.sin(x * 0.15) * Math.cos(y * 0.15) * 0.2,
                flow: Math.random() * 0.4 + 0.4,
                age: Math.random() * 100,
                crystalType: Math.floor(Math.random() * 4),
                intensity: Math.random() * 0.5 + 0.5
            };
        }
    }
}

function updateCrystalMatrix(time) {
    clearGrid();
    crystalTime = time * 0.001;
    
    for (let x = 0; x < WIDTH; x++) {
        for (let y = 0; y < HEIGHT; y++) {
            const cell = crystalMap[x][y];
            
            // Update flow with crystal-like patterns
            const crystalPulse = Math.sin(x * 0.08 + crystalTime * 1.5) * 
                                Math.cos(y * 0.08 + crystalTime * 1.2) * 0.4;
            cell.flow = Math.max(0, Math.min(1, cell.flow + crystalPulse * 0.02));
            
            // Update intensity
            cell.intensity = Math.sin(cell.age * 0.03 + crystalTime * 2.5) * 0.5 + 0.5;
            cell.age += 0.05;
            
            // Choose crystal character based on type and flow
            let char = ' ';
            if (cell.flow > 0.7) {
                char = CRYSTAL_CHARS[cell.crystalType * 3]; // Main crystal
            } else if (cell.flow > 0.5) {
                char = CRYSTAL_CHARS[cell.crystalType * 3 + 1]; // Medium crystal
            } else if (cell.flow > 0.3) {
                char = CRYSTAL_CHARS[cell.crystalType * 3 + 2]; // Small crystal
            } else {
                char = ' ';
            }
            
            // Choose color based on intensity
            const colorIndex = Math.floor(cell.intensity * CRYSTAL_COLORS.length);
            const color = CRYSTAL_COLORS[colorIndex % CRYSTAL_COLORS.length];
            
            // Add some sparkle effects
            if (cell.flow > 0.8 && Math.random() < 0.15) {
                char = '✦';
            }
            
            setChar(x, y, char, color);
        }
    }
}


// Scene 24: Plasma Wave - Complex sine wave patterns creating organic plasma effects
function updatePlasma(time) {
    clearGrid();
    plasmaFrame++;
    
    // Pre-calculate common values
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const time1 = plasmaFrame * 0.05;
    const time2 = plasmaFrame * 0.03;
    const time3 = plasmaFrame * 0.04;
    const time4 = plasmaFrame * 0.5;
    
    // Performance optimization: reduce resolution for large screens
    const step = WIDTH > 100 ? 2 : 1;
    
    for (let y = 0; y < HEIGHT; y += step) {
        for (let x = 0; x < WIDTH; x += step) {
            // Base wave 1 (slow vertical flow)
            let d1 = Math.sin(x * 0.1 + time1);
            
            // Base wave 2 (horizontal spiral)
            let d2 = Math.cos(y * 0.08 + time2);

            // Radial wave (circular effect from center) - simplified
            const distX = x - centerX;
            const distY = y - centerY;
            const radialDist = (distX * distX + distY * distY) * 0.0025; // Avoid sqrt
            let d3 = Math.sin(radialDist + time3);
            
            // Combined density value
            let density = (d1 + d2 + d3) / 3;

            // Normalize the density (which is between -1 and 1) to a scale of 0 to 1
            let normalizedDensity = (density + 1) * 0.5; 
            if (normalizedDensity < 0) normalizedDensity = 0;
            if (normalizedDensity > 1) normalizedDensity = 1;

            // Map the normalized density to a character index
            const charIndex = Math.floor(normalizedDensity * (PLASMA_CHARS.length - 1));
            const char = PLASMA_CHARS[charIndex];
            
            // Calculate color based on density - simplified
            const hue = (time4 + normalizedDensity * 60) % 360;
            const brightness = 50 + normalizedDensity * 50;
            const color = `hsl(${hue}, 100%, ${brightness}%)`;
            
            // Fill multiple pixels for step > 1
            for (let dy = 0; dy < step && y + dy < HEIGHT; dy++) {
                for (let dx = 0; dx < step && x + dx < WIDTH; dx++) {
                    setChar(x + dx, y + dy, char, color);
                }
            }
        }
    }
}

// Scene 25: Vortex Swirl - Classic swirling pattern
function updateVortex(time) {
    clearGrid();
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const t = time * 0.001;
    const spinSpeed = 0.5;
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const dx = x - centerX;
            const dy = y - centerY;
            const r = Math.sqrt(dx * dx + dy * dy);
            let theta = Math.atan2(dy, dx);
            theta += (r * 0.1) + (t * spinSpeed);
            const density = (Math.sin(theta) + Math.sin(r * 0.5 + t * 0.5) + 2) / 4;
            setDensity(x, y, density, '#00FFFF');
        }
    }
}

// Scene 26: Vortex Tunnel - Swirling tunnel effect with depth
function updateVortexTunnel(time) {
    clearGrid();
    vortexFrame++;
    
    // Pre-calculate common values
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const time1 = vortexFrame * 0.02;
    const time2 = vortexFrame * 0.03;
    const time3 = vortexFrame * 0.05;
    const time4 = vortexFrame * 0.3;
    
    // Performance optimization: reduce resolution for large screens
    const step = WIDTH > 100 ? 2 : 1;
    
    for (let y = 0; y < HEIGHT; y += step) {
        for (let x = 0; x < WIDTH; x += step) {
            // Calculate coordinates relative to the center
            const distX = x - centerX;
            const distY = y - centerY;
            const distSquared = distX * distX + distY * distY;
            const distance = Math.sqrt(distSquared); 
            const angle = Math.atan2(distY, distX);

            // Creates a pulsating, depth-like effect
            let density = Math.sin(distance * 0.2 + time1);
            // Adds a circular, swirling component
            density += Math.sin(angle * 8 + time2) * 0.5; 
            
            // Creates the visual 'rings' of the tunnel
            let vortex = Math.sin(distance * 0.1 - time3);
            
            const combinedDensity = (density + vortex) / 2;
            
            // Normalize the density (which is between -1 and 1) to a scale of 0 to 1
            let normalizedDensity = (combinedDensity + 1) * 0.5;
            if (normalizedDensity < 0) normalizedDensity = 0;
            if (normalizedDensity > 1) normalizedDensity = 1;

            // Map the normalized density to a character index
            const charIndex = Math.floor(normalizedDensity * (VORTEX_CHARS.length - 1));
            const char = VORTEX_CHARS[charIndex];
            
            // Calculate color based on distance and time - simplified
            const hue = (time4 + distance * 2) % 360;
            const brightness = Math.max(20, 80 - distance * 0.5);
            const color = `hsl(${hue}, 100%, ${brightness}%)`;
            
            // Fill multiple pixels for step > 1
            for (let dy = 0; dy < step && y + dy < HEIGHT; dy++) {
                for (let dx = 0; dx < step && x + dx < WIDTH; dx++) {
                    setChar(x + dx, y + dy, char, color);
                }
            }
        }
    }
}

// Scene 26: Sine Scroller - Vertical scrolling bands
function updateSine(time) {
    clearGrid();
    sineFrame++;
    
    // Pre-calculate common values
    const time1 = sineFrame * 0.06;
    const time2 = sineFrame * 0.02;
    const time3 = sineFrame * 0.4;
    
    // Performance optimization: reduce resolution for large screens
    const step = WIDTH > 100 ? 2 : 1;
    
    for (let y = 0; y < HEIGHT; y += step) {
        for (let x = 0; x < WIDTH; x += step) {
            // Creates sharp vertical scrolling bands
            let d1 = Math.sin(x * 0.15 + time1);
            // Creates subtle horizontal movement
            let d2 = Math.cos(y * 0.07 + time2);
            
            const density = (d1 * 0.8 + d2 * 0.5); // Adjusted scale for more contrast
            
            // Normalize the density (which is between -1 and 1) to a scale of 0 to 1
            let normalizedDensity = (density + 1) * 0.5;
            if (normalizedDensity < 0) normalizedDensity = 0;
            if (normalizedDensity > 1) normalizedDensity = 1;

            // Map the normalized density to a character index
            const charIndex = Math.floor(normalizedDensity * (SINE_CHARS.length - 1));
            const char = SINE_CHARS[charIndex];
            
            // Calculate color based on position and time - simplified
            const hue = (time3 + x * 2) % 360;
            const brightness = 50 + normalizedDensity * 50;
            const color = `hsl(${hue}, 100%, ${brightness}%)`;
            
            // Fill multiple pixels for step > 1
            for (let dy = 0; dy < step && y + dy < HEIGHT; dy++) {
                for (let dx = 0; dx < step && x + dx < WIDTH; dx++) {
                    setChar(x + dx, y + dy, char, color);
                }
            }
        }
    }
}

// Scene 27: Starfield Noise - Cloud/nebula effect
function updateStarfield(time) {
    clearGrid();
    starfieldFrame++;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const noise = Math.sin(x * 0.1) + Math.cos(y * 0.1) + Math.sin(starfieldFrame * 0.01) * 0.5;
            const density = (noise * 0.5) + (Math.random() * 0.5);
            const normalizedDensity = Math.max(0, Math.min(1, (density - 0.5 + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (STARFIELD_CHARS.length - 1));
            const char = STARFIELD_CHARS[charIndex];
            
            const hue = (starfieldFrame * 0.2 + x * 0.5) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 28: Radial Ripples - Hypnotic ripples from center
function updateRipples(time) {
    clearGrid();
    ripplesFrame++;
    
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const distX = x - centerX;
            const distY = y - centerY;
            const distance = Math.sqrt(distX * distX + distY * distY);
            let density = Math.sin(distance * 0.3 - ripplesFrame * 0.08);
            density += Math.sin(x * 0.05) * 0.3;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (RIPPLES_CHARS.length - 1));
            const char = RIPPLES_CHARS[charIndex];
            
            const hue = (ripplesFrame * 0.3 + distance * 0.5) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 29: 3D Plane Rotate - Rotating heightmap
function updatePlane3D(time) {
    clearGrid();
    plane3dFrame++;
    
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const rotationAngle = plane3dFrame * 0.01;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const centerXPos = x - centerX;
            const centerYPos = y - centerY;
            const rotatedX = centerXPos * Math.cos(rotationAngle) - centerYPos * Math.sin(rotationAngle);
            const rotatedY = centerXPos * Math.sin(rotationAngle) + centerYPos * Math.cos(rotationAngle);
            let density = Math.sin(rotatedX * 0.15);
            density += Math.cos(rotatedY * 0.15 + plane3dFrame * 0.03);
            density *= 0.6;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (PLANE3D_CHARS.length - 1));
            const char = PLANE3D_CHARS[charIndex];
            
            const hue = (plane3dFrame * 0.4 + Math.abs(rotatedX) * 0.1) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 30: Diagonal Rain - Diagonal stripe pattern
function updateDiagonal(time) {
    clearGrid();
    diagonalFrame++;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            let density = Math.sin((x + y) * 0.1 + diagonalFrame * 0.1);
            density += Math.sin((x - y) * 0.15 - diagonalFrame * 0.05) * 0.3;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (DIAGONAL_CHARS.length - 1));
            const char = DIAGONAL_CHARS[charIndex];
            
            const hue = (diagonalFrame * 0.5 + (x + y) * 0.1) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 31: Wavy Bars - Vertical wavy bars
function updateWavy(time) {
    clearGrid();
    wavyFrame++;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            let density = Math.sin(x * 0.2 + wavyFrame * 0.04);
            density += Math.cos(y * 0.1 + density * 5) * 0.4;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (WAVY_CHARS.length - 1));
            const char = WAVY_CHARS[charIndex];
            
            const hue = (wavyFrame * 0.3 + x * 0.2) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 32: Pulsing Checkers - Pulsing checkerboard pattern
function updateChecker(time) {
    clearGrid();
    checkerFrame++;
    
    const pulse = Math.sin(checkerFrame * 0.05);
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const checkPattern = (Math.floor(x / 5) + Math.floor(y / 5)) % 2;
            let density = checkPattern * 2 - 1;
            density *= pulse * 0.8;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (CHECKER_CHARS.length - 1));
            const char = CHECKER_CHARS[charIndex];
            
            const hue = (checkerFrame * 0.1 + (x + y) * 0.05) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 33: Psychedelic Swirl - Complex spiral pattern
function updateSpiral(time) {
    clearGrid();
    spiralFrame++;
    
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const distX = x - centerX;
            const distY = y - centerY;
            const angle = Math.atan2(distY, distX);
            let density = Math.sin(angle * 10 + spiralFrame * 0.05);
            density += Math.cos(Math.sqrt(distX * distX + distY * distY) * 0.1 - spiralFrame * 0.02);
            density /= 1.5;
            
            const normalizedDensity = Math.max(0, Math.min(1, (density + 1) / 2));
            
            const charIndex = Math.floor(normalizedDensity * (SPIRAL_CHARS.length - 1));
            const char = SPIRAL_CHARS[charIndex];
            
            const hue = (spiralFrame * 0.2 + angle * 57.3) % 360;
            const color = `hsl(${hue}, 100%, ${50 + normalizedDensity * 50}%)`;
            
            setChar(x, y, char, color);
        }
    }
}

// Scene 34: Digital Streamfall - Horizontal flowing streams with dynamic colors
function generateInitialCell() {
    const colorClass = STREAMFALL_COLORS[Math.floor(Math.random() * STREAMFALL_COLORS.length)];
    return { 
        char: ' ', 
        colorClass: colorClass, 
        intensity: 0.0
    };
}

function initStreamfall() {
    streamfallGrid = [];
    for (let r = 0; r < STREAMFALL_ROWS; r++) {
        streamfallGrid[r] = [];
        for (let c = 0; c < STREAMFALL_COLS; c++) {
            streamfallGrid[r][c] = generateInitialCell();
        }
    }
    
    // Add initial visible cells on the left side for better flow
    for (let r = 0; r < STREAMFALL_ROWS; r++) {
        for (let c = 0; c < 10; c++) { // Leftmost 10 columns
            if (Math.random() < 0.5) { // 50% chance
                streamfallGrid[r][c].intensity = 1.0;
                streamfallGrid[r][c].char = STREAMFALL_CHARS[Math.floor(Math.random() * 4)];
                streamfallGrid[r][c].colorClass = STREAMFALL_COLORS[Math.floor(Math.random() * STREAMFALL_COLORS.length)];
            }
        }
    }
}

function updateStreamfall(time) {
    // Frame limiting logic
    if (time - streamfallLastTime < STREAMFALL_FRAME_INTERVAL) {
        return;
    }
    streamfallLastTime = time - (time % STREAMFALL_FRAME_INTERVAL);
    
    // Iterate columns from right to left to ensure current state affects the cell to its right (flow right)
    for (let c = STREAMFALL_COLS - 1; c >= 0; c--) {
        for (let r = 0; r < STREAMFALL_ROWS; r++) { 
            let cell = streamfallGrid[r][c];

            // 1. **Decay (Fading)**: Reduce intensity (fade out)
            cell.intensity *= 0.9; 

            // 2. **Inheritance/Flow (Flowing Right)**: 
            if (c > 0) { // Check if not the leftmost column
                const leftCell = streamfallGrid[r][c - 1];
                
                // If the cell to the left is bright, this cell has a chance to light up, simulating the horizontal flow.
                if (leftCell.intensity > 0.1 && Math.random() < 0.8) {
                    // Increase brightness, clamped at 1.0
                    cell.intensity = Math.min(1.0, cell.intensity + 0.6); 
                    
                    // Inherit the character AND COLOR from the left cell
                    cell.char = leftCell.char; 
                    cell.colorClass = leftCell.colorClass; 
                }
            }

            // 3. **Sprouting (New drops)**: Sprout new streams on the left side (c < COLS / 3).
            if (cell.intensity < 0.1 && c < STREAMFALL_COLS / 3 && Math.random() < 0.05) {
                cell.intensity = 1.0;
                // Give it a new random, solid line character
                cell.char = STREAMFALL_CHARS[Math.floor(Math.random() * 4)]; // '|', '/', '\', '█'
                // Give it a fresh, new random color to carry across the stream
                cell.colorClass = STREAMFALL_COLORS[Math.floor(Math.random() * STREAMFALL_COLORS.length)]; 
            }
            
            // 4. **Reset/Clear**: If intensity drops too low, reset the character to space
            if (cell.intensity < 0.05) {
                cell.char = ' ';
                cell.intensity = 0.0;
            }
        }
    }
}

function renderStreamfall() {
    let artHTML = '';

    for (let r = 0; r < STREAMFALL_ROWS; r++) {
        let line = '';
        for (let c = 0; c < STREAMFALL_COLS; c++) {
            const cell = streamfallGrid[r][c];
            // Use intensity for opacity and fix it to 2 decimal places for the style attribute
            const opacity = cell.intensity.toFixed(2); 
            
            // Convert Tailwind classes to inline styles for compatibility
            let colorStyle = '';
            switch(cell.colorClass) {
                case 'text-cyan-400': colorStyle = 'color: #22d3ee'; break;
                case 'text-yellow-400': colorStyle = 'color: #facc15'; break;
                case 'text-red-500': colorStyle = 'color: #ef4444'; break;
                case 'text-fuchsia-400': colorStyle = 'color: #e879f9'; break;
                case 'text-orange-500': colorStyle = 'color: #f97316'; break;
                case 'text-teal-400': colorStyle = 'color: #2dd4bf'; break;
                case 'text-white': colorStyle = 'color: #ffffff'; break;
                default: colorStyle = 'color: #ffffff';
            }
            
            line += `<span style="${colorStyle}; opacity: ${opacity};">${cell.char}</span>`;
        }
        artHTML += line + '\n';
    }
    
    // Update the ASCII output directly
    asciiOutput.innerHTML = artHTML;
}

// Scene 35: Binary Rain - Falling binary digits
function updateBinaryRain(time) {
    clearGrid();
    effectTime = time * 0.001;
    
    // Add new drops
    if (Math.random() < 0.3) {
        binaryDrops.push({
            x: Math.floor(Math.random() * WIDTH),
            y: 0,
            speed: Math.random() * 2 + 1,
            char: BINARY_CHARS[Math.floor(Math.random() * BINARY_CHARS.length)]
        });
    }
    
    // Update and render drops
    for (let i = binaryDrops.length - 1; i >= 0; i--) {
        const drop = binaryDrops[i];
        drop.y += drop.speed;
        
        if (drop.y < HEIGHT) {
            setChar(drop.x, drop.y, drop.char, '#00FF00');
        } else {
            binaryDrops.splice(i, 1);
        }
    }
}



// Scene 21: ASCII Torus - 3D torus rendered with ASCII characters
function updateTorus(time) {
    clearGrid();
    torusTime = time * 0.001;
    
    // Update rotation
    torusRotationX = 55 * Math.PI / 180; // Fixed X rotation like in the original
    torusRotationY += 0.01;
    torusRotationZ += 0.005;
    
    const drawPoints = [];
    
    // Generate torus points
    for (let i = 0; i < TORUS_RINGS; i++) {
        for (let j = 0; j < TORUS_SEGMENTS; j++) {
            const u = (i / TORUS_RINGS) * Math.PI * 2;
            const v = (j / TORUS_SEGMENTS) * Math.PI * 2;
            
            // Calculate torus position
            const x = (TORUS_MAJOR_RADIUS + TORUS_MINOR_RADIUS * Math.cos(v)) * Math.cos(u);
            const y = TORUS_MINOR_RADIUS * Math.sin(v);
            const z = (TORUS_MAJOR_RADIUS + TORUS_MINOR_RADIUS * Math.cos(v)) * Math.sin(u);
            
            // Apply rotations
            let rotatedX = x;
            let rotatedY = y;
            let rotatedZ = z;
            
            // X rotation
            const cosX = Math.cos(torusRotationX);
            const sinX = Math.sin(torusRotationX);
            const tempY = rotatedY * cosX - rotatedZ * sinX;
            const tempZ = rotatedY * sinX + rotatedZ * cosX;
            rotatedY = tempY;
            rotatedZ = tempZ;
            
            // Y rotation
            const cosY = Math.cos(torusRotationY);
            const sinY = Math.sin(torusRotationY);
            const tempX = rotatedX * cosY - rotatedZ * sinY;
            const tempZ2 = rotatedX * sinY + rotatedZ * cosY;
            rotatedX = tempX;
            rotatedZ = tempZ2;
            
            // Z rotation
            const cosZ = Math.cos(torusRotationZ);
            const sinZ = Math.sin(torusRotationZ);
            const tempX2 = rotatedX * cosZ - rotatedY * sinZ;
            const tempY2 = rotatedX * sinZ + rotatedY * cosZ;
            rotatedX = tempX2;
            rotatedY = tempY2;
            
            // Project to screen (simple perspective projection)
            const distance = 15; // Camera distance
            const scale = 200; // Scale factor
            const px = Math.floor((rotatedX * scale) / (distance - rotatedZ) + WIDTH / 2);
            const py = Math.floor((rotatedY * scale) / (distance - rotatedZ) + HEIGHT / 2);
            const pz = rotatedZ;
            
            // Check if point is visible and within screen bounds
            if (px >= 0 && px < WIDTH && py >= 0 && py < HEIGHT && pz > -distance) {
                // Calculate UV coordinates for texture mapping
                const uv = (i / TORUS_RINGS) * Math.PI * 2;
                const vv = (j / TORUS_SEGMENTS) * Math.PI * 2;
                
                // Create animated lines effect similar to the shader
                const lines = Math.abs(Math.sin((vv - torusTime * 84.80) * 0.5));
                const intensity = Math.abs(Math.sin((uv - torusTime * 0.5) * 0.5));
                
                // Choose character based on line intensity
                let char = ' ';
                if (lines > 0.8) {
                    char = TORUS_CHARS[0]; // '█'
                } else if (lines > 0.6) {
                    char = TORUS_CHARS[1]; // '▓'
                } else if (lines > 0.4) {
                    char = TORUS_CHARS[2]; // '▒'
                } else if (lines > 0.2) {
                    char = TORUS_CHARS[3]; // '░'
                } else {
                    char = ' ';
                }
                
                // Choose color based on intensity
                const colorIndex = Math.floor(intensity * TORUS_COLORS.length);
                const color = TORUS_COLORS[colorIndex % TORUS_COLORS.length];
                
                // Add some depth-based character variation
                if (pz > 0) {
                    if (char === '█') char = TORUS_CHARS[4]; // '●'
                    else if (char === '▓') char = TORUS_CHARS[5]; // '○'
                    else if (char === '▒') char = TORUS_CHARS[6]; // '•'
                    else if (char === '░') char = TORUS_CHARS[7]; // '·'
                }
                
                drawPoints.push({ px, py, pz, char, color });
            }
        }
    }
    
    // Sort by depth and draw
    drawPoints.sort((a, b) => b.pz - a.pz);
    for (const point of drawPoints) {
        setChar(point.px, point.py, point.char, point.color);
    }
}

// --- CLI UI Animations ---

// Scene 15: Progress Bars - Various progress bar styles for CLI
function initProgressBars() {
    progressBars = [];
    const numBars = 6;
    
    for (let i = 0; i < numBars; i++) {
        progressBars.push({
            x: 5,
            y: 5 + i * 3,
            width: WIDTH - 10,
            progress: 0,
            speed: Math.random() * 0.02 + 0.01,
            style: i,
            color: PROGRESS_COLORS[i % PROGRESS_COLORS.length],
            label: `Task ${i + 1}`,
            showPercentage: true
        });
    }
}

function updateProgressBars(time) {
    clearGrid();
    
    for (let i = 0; i < progressBars.length; i++) {
        const bar = progressBars[i];
        
        // Update progress
        bar.progress += bar.speed;
        if (bar.progress > 1) {
            bar.progress = 0;
        }
        
        // Draw label
        const label = `${bar.label}:`;
        for (let j = 0; j < label.length && j < bar.x - 1; j++) {
            setChar(bar.x - label.length + j, bar.y, label[j], '#FFFFFF');
        }
        
        // Draw progress bar
        const filledWidth = Math.floor(bar.progress * bar.width);
        
        for (let x = 0; x < bar.width; x++) {
            const charY = bar.y;
            const charX = bar.x + x;
            
            if (x < filledWidth) {
                // Filled portion
                let char = '█';
                if (bar.style === 1) {
                    char = '▓';
                } else if (bar.style === 2) {
                    char = '▒';
                } else if (bar.style === 3) {
                    char = '░';
                } else if (bar.style === 4) {
                    char = (x % 2 === 0) ? '▌' : '▐';
                } else if (bar.style === 5) {
                    char = (x % 2 === 0) ? '▄' : '▀';
                }
                setChar(charX, charY, char, bar.color);
            } else {
                // Empty portion
                setChar(charX, charY, '░', '#444444');
            }
        }
        
        // Draw percentage
        if (bar.showPercentage) {
            const percentage = Math.floor(bar.progress * 100);
            const percentText = `${percentage}%`;
            for (let j = 0; j < percentText.length; j++) {
                setChar(bar.x + bar.width + 2 + j, bar.y, percentText[j], '#FFFFFF');
            }
        }
    }
}

// Scene 16: CLI Spinners - Various spinner animations
function updateSpinner(time) {
    clearGrid();
    spinnerTime = time * 0.001;
    
    const centerX = Math.floor(WIDTH / 2);
    const centerY = Math.floor(HEIGHT / 2);
    
    // Draw multiple spinners
    for (let i = 0; i < SPINNER_FRAMES.length; i++) {
        const frames = SPINNER_FRAMES[i];
        const frameIndex = Math.floor(spinnerTime * 8) % frames.length;
        const char = frames[frameIndex];
        
        const x = centerX - 10 + i * 4;
        const y = centerY - 3 + i;
        
        // Draw spinner
        setChar(x, y, char, PROGRESS_COLORS[i % PROGRESS_COLORS.length]);
        
        // Draw label
        const label = `Spinner ${i + 1}`;
        for (let j = 0; j < label.length; j++) {
            setChar(x + 2 + j, y, label[j], '#FFFFFF');
        }
    }
    
    // Draw a large central spinner
    const largeFrames = SPINNER_FRAMES[0];
    const largeFrameIndex = Math.floor(spinnerTime * 12) % largeFrames.length;
    const largeChar = largeFrames[largeFrameIndex];
    setChar(centerX, centerY, largeChar, '#00FF00');
    
    // Draw loading text
    const loadingText = 'Loading...';
    for (let i = 0; i < loadingText.length; i++) {
        setChar(centerX - Math.floor(loadingText.length / 2) + i, centerY + 2, loadingText[i], '#FFFFFF');
    }
}

// Scene 17: Typewriter - Typewriter effect with multiple texts
function initTypewriter() {
    typewriterText = '';
    typewriterIndex = 0;
    typewriterTime = 0;
}

function updateTypewriter(time) {
    clearGrid();
    typewriterTime = time * 0.001;
    
    const centerX = Math.floor(WIDTH / 2);
    const centerY = Math.floor(HEIGHT / 2);
    
    // Cycle through different texts
    const textIndex = Math.floor(typewriterTime / 3) % TYPEWRITER_TEXTS.length;
    const targetText = TYPEWRITER_TEXTS[textIndex];
    
    // Typewriter effect
    const typingSpeed = 0.1;
    const currentLength = Math.floor((typewriterTime % 3) / typingSpeed);
    
    if (currentLength <= targetText.length) {
        typewriterText = targetText.substring(0, currentLength);
    } else {
        typewriterText = targetText;
    }
    
    // Draw the text
    const startX = centerX - Math.floor(typewriterText.length / 2);
    for (let i = 0; i < typewriterText.length; i++) {
        setChar(startX + i, centerY, typewriterText[i], '#00FF00');
    }
    
    // Draw cursor
    if (Math.floor(time * 0.01) % 2 === 0) {
        setChar(startX + typewriterText.length, centerY, '_', '#FFFFFF');
    }
    
    // Draw some decorative elements
    const decorText = '> ';
    for (let i = 0; i < decorText.length; i++) {
        setChar(startX - 3 + i, centerY, decorText[i], '#888888');
    }
    
    // Draw status
    const statusText = `Text ${textIndex + 1}/${TYPEWRITER_TEXTS.length}`;
    for (let i = 0; i < statusText.length; i++) {
        setChar(centerX - Math.floor(statusText.length / 2) + i, centerY + 2, statusText[i], '#666666');
    }
}

// --- Voxel World Logic ---
function getBlock(x, y, z) {
    x = Math.floor(x);
    y = Math.floor(y);
    z = Math.floor(z);
    if (x < 0 || x >= WORLD_SIZE || y < 0 || y >= WORLD_SIZE || z < 0 || z >= WORLD_SIZE) {
        return 0;
    }
    return voxelWorld[x][y][z];
}

function initVoxel() {
    voxelWorld = [];
    for (let x = 0; x < WORLD_SIZE; x++) {
        voxelWorld[x] = [];
        for (let y = 0; y < WORLD_SIZE; y++) {
            voxelWorld[x][y] = [];
            for (let z = 0; z < WORLD_SIZE; z++) {
                const height = Math.floor((Math.sin(x * 0.5) + Math.cos(z * 0.5) + 2) * 2.5) + 1;
                if (y < height) {
                    if (y === height - 1) {
                        voxelWorld[x][y][z] = 1;
                    } else if (y >= height - 3) {
                        voxelWorld[x][y][z] = 2;
                    } else {
                        voxelWorld[x][y][z] = 3;
                    }
                } else {
                    voxelWorld[x][y][z] = 0;
                }
            }
        }
    }
}

function toggleVoxelShading() {
    useComplexShading = !useComplexShading;
    const btn = document.getElementById('btn-shading-toggle');
    if (useComplexShading) {
         btn.textContent = "◼ Complex Shading";
         btn.classList.remove('text-gray-400', 'border-gray-600', 'hover:border-gray-500');
         btn.classList.add('text-lime-300', 'border-lime-500', 'hover:bg-lime-900/50');
    } else {
         btn.textContent = "◻ Simple Shading";
         btn.classList.remove('text-lime-300', 'border-lime-500', 'hover:bg-lime-900/50');
         btn.classList.add('text-gray-400', 'border-gray-600', 'hover:border-gray-500');
    }
}

function updateVoxel(time) {
    clearGrid();
    const camOrbitRadius = WORLD_SIZE * 0.8;
    const camSpeed = time * 0.00015;
    playerPos[0] = WORLD_SIZE / 2 + Math.cos(camSpeed) * camOrbitRadius;
    playerPos[2] = WORLD_SIZE / 2 + Math.sin(camSpeed) * camOrbitRadius;
    const yaw = voxelYaw; 
    const pitch = voxelPitch; 
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);
    const FOV_VOXEL = 0.5; 
    const ASPECT_RATIO_VOXEL = CHAR_WIDTH_PX / CHAR_HEIGHT_PX;
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            const rx = (2 * x / WIDTH - 1) * ASPECT_RATIO_VOXEL * FOV_VOXEL;
            const ry = (1 - 2 * y / HEIGHT) * FOV_VOXEL;
            const rz = 1; 
            let dirY = ry * cosPitch - rz * sinPitch;
            let tempZ = ry * sinPitch + rz * cosPitch;
            let dirX = rx * cosYaw + tempZ * sinYaw;
            let dirZ = tempZ * cosYaw - rx * sinYaw;
            const rayDir = [dirX, dirY, dirZ];
            let blockId = 0;
            let distance = 0;
            const stepSize = 0.1; 
            let currX = playerPos[0];
            let currY = playerPos[1];
            let currZ = playerPos[2];
            let prevBlockY = Math.floor(playerPos[1]); 
            while (distance < MAX_RAY_DIST) {
                const blockY = Math.floor(currY);
                blockId = getBlock(currX, currY, currZ);
                if (blockId !== 0) {
                    let hitFace = 'side';
                    if (prevBlockY !== blockY) {
                        hitFace = 'top';
                    }
                    const normalizedDist = Math.min(distance / MAX_FOG_DENSITY, 1);
                    let char;
                    if (useComplexShading) {
                        const charSet = BLOCK_CHARS_COMPLEX[blockId][hitFace];
                        const finalCharIndex = Math.floor((1 - normalizedDist) * (charSet.length - 1));
                        char = charSet[finalCharIndex];
                    } else {
                        const charSet = BLOCK_CHARS_SIMPLE[blockId];
                        const finalCharIndex = Math.floor((1 - normalizedDist) * (charSet.length - 1));
                        char = charSet[finalCharIndex];
                    }
                    setChar(x, y, char, '#7CFC00');
                    break; 
                }
                prevBlockY = Math.floor(currY);
                currX += rayDir[0] * stepSize;
                currY += rayDir[1] * stepSize;
                currZ += rayDir[2] * stepSize;
                distance += stepSize;
            }
            if (blockId === 0) {
                setChar(x, y, ' '); 
            }
        }
    }
}

function setupVoxelMouseControl() {
    if (!mouseMoveListener) {
        mouseMoveListener = handleVoxelMouseMove;
        document.addEventListener('mousemove', mouseMoveListener);
    }
    asciiOutput.onclick = () => {
        if (!document.pointerLockElement) {
            asciiOutput.requestPointerLock();
        }
    };
    voxelYaw = 0;
    voxelPitch = 0; 
}

function cleanupVoxelMouseControl() {
    if (mouseMoveListener) {
        document.removeEventListener('mousemove', mouseMoveListener);
        mouseMoveListener = null;
    }
    if (document.pointerLockElement) {
        document.exitPointerLock();
    }
}

function handleVoxelMouseMove(e) {
    voxelYaw += e.movementX * MOUSE_SENSITIVITY;
    voxelPitch += -e.movementY * MOUSE_SENSITIVITY;
    const pitchLimit = Math.PI / 2 - 0.01;
    voxelPitch = Math.max(-pitchLimit, Math.min(pitchLimit, voxelPitch));
    voxelYaw %= (2 * Math.PI);
}

// --- Sparkline Charts Logic ---
function initSparklines() {
    sparklineData = [];
    for (let i = 0; i < NUM_SPARKLINES; i++) {
        const initialValue = Math.random() * 0.5 + 0.25; 
        const dataLength = WIDTH; 
        const line = [];
        for (let j = 0; j < dataLength; j++) {
            line.push(initialValue); 
        }
        sparklineData.push(line);
    }
}

function updateSparklines(time) {
    clearGrid();
    const verticalSpacing = HEIGHT / (NUM_SPARKLINES + 1);
    const amp = 0.05; // Increased amplitude for more dramatic movement
    const timeFactor = time * 0.002; // Faster animation
    
    // Update sparkline data with more complex patterns
    for (let i = 0; i < NUM_SPARKLINES; i++) {
        const line = sparklineData[i];
        const lastValue = line[line.length - 1];
        
        // Multiple noise sources for more complex movement
        const noise1 = (Math.random() - 0.5) * amp;
        const noise2 = Math.sin(timeFactor * 0.5 + i * 0.3) * amp * 0.5;
        const noise3 = Math.cos(timeFactor * 0.3 + i * 0.7) * amp * 0.3;
        
        // Different trends for each line
        const trend1 = Math.sin(timeFactor + i * 2) * 0.015;
        const trend2 = Math.cos(timeFactor * 0.7 + i * 1.5) * 0.01;
        const trend3 = Math.sin(timeFactor * 1.3 + i * 0.8) * 0.008;
        
        let newValue = lastValue + noise1 + noise2 + noise3 + trend1 + trend2 + trend3;
        newValue = Math.max(0.05, Math.min(0.95, newValue)); 
        line.shift();
        line.push(newValue);
    }
    
    // Render sparklines with enhanced colors and effects
    for (let i = 0; i < NUM_SPARKLINES; i++) {
        const line = sparklineData[i];
        const lineMidpoint = verticalSpacing * (i + 1);
        const chartHeight = verticalSpacing * 0.7; 
        
        // Color cycling for each line
        const hue = (i * 60 + timeFactor * 50) % 360;
        const baseColor = `hsl(${hue}, 100%, 60%)`;
        const brightColor = `hsl(${hue}, 100%, 80%)`;
        const dimColor = `hsl(${hue}, 100%, 40%)`;
        
        // Draw the sparkline with enhanced effects
        for (let x = 0; x < WIDTH; x++) {
            const y = lineMidpoint - chartHeight * (line[x] - 0.5);
            const prevY = x > 0 ? lineMidpoint - chartHeight * (line[x - 1] - 0.5) : y;
            
            // Main line with varying characters
            let char = '•';
            let color = baseColor;
            
            // Character variation based on value and position
            const value = line[x];
            if (value > 0.8) {
                char = '█';
                color = brightColor;
            } else if (value > 0.6) {
                char = '▓';
                color = baseColor;
            } else if (value > 0.4) {
                char = '▒';
                color = baseColor;
            } else if (value > 0.2) {
                char = '░';
                color = dimColor;
            } else {
                char = '·';
                color = dimColor;
            }
            
            // Draw main point
            if (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT) {
                setChar(x, y, char, color);
            }
            
            // Draw connecting line with gradient effect
            if (x > 0) {
                const steps = Math.max(1, Math.abs(y - prevY));
                for (let s = 0; s <= steps; s++) {
                    const interpY = prevY + (y - prevY) * (s / steps);
                    const interpX = x - 1 + (s / steps);
                    
                    if (interpX >= 0 && interpX < WIDTH && interpY >= 0 && interpY < HEIGHT) {
                        // Fade color along the line
                        const fade = s / steps;
                        const lineColor = `hsl(${hue}, 100%, ${60 + fade * 20}%)`;
                        setChar(interpX, interpY, '·', lineColor);
                    }
                }
            }
            
            // Add glow effect for high values
            if (value > 0.7) {
                for (let dx = -1; dx <= 1; dx++) {
                    for (let dy = -1; dy <= 1; dy++) {
                        if (dx === 0 && dy === 0) continue;
                        const glowX = x + dx;
                        const glowY = y + dy;
                        if (glowX >= 0 && glowX < WIDTH && glowY >= 0 && glowY < HEIGHT) {
                            const glowChar = grid[glowY * WIDTH + glowX];
                            if (glowChar === ' ') {
                                setChar(glowX, glowY, '.', `hsl(${hue}, 100%, 30%)`);
                            }
                        }
                    }
                }
            }
            
            // Current position indicator
            if (x === WIDTH - 1) {
                setChar(x, y, '●', brightColor);
                
                // Add trailing effect
                for (let t = 1; t <= 3; t++) {
                    const trailX = x - t;
                    if (trailX >= 0) {
                        const trailY = lineMidpoint - chartHeight * (line[trailX] - 0.5);
                        if (trailY >= 0 && trailY < HEIGHT) {
                            const trailChar = t === 1 ? '○' : t === 2 ? '◦' : '·';
                            const trailColor = `hsl(${hue}, 100%, ${60 - t * 15}%)`;
                            setChar(trailX, trailY, trailChar, trailColor);
                        }
                    }
                }
            }
        }
        
        // Enhanced labels with color
        if (WIDTH > 25) {
            const labelY = Math.floor(lineMidpoint - chartHeight / 2);
            const labelColor = `hsl(${hue}, 100%, 70%)`;
            setChar(0, labelY, `L${i+1}`, labelColor);
            
            // Add value indicator
            const currentValue = line[line.length - 1];
            const valueStr = currentValue.toFixed(2);
            if (WIDTH > 35) {
                setChar(3, labelY, valueStr, labelColor);
            }
        }
    }
    
    // Add background grid for reference
    for (let y = 0; y < HEIGHT; y += verticalSpacing) {
        for (let x = 0; x < WIDTH; x += 10) {
            if (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT) {
                setChar(x, y, '·', '#333333');
            }
        }
    }
}

// --- Loading Animation Logic ---
function updateLoading(time) {
    clearGrid();
    loadingTime = time * 0.003; // Speed of animation
    
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;
    const totalWidth = LOADING_COUNT * LOADING_SIZE;
    const margin = -LOADING_SIZE * 0.5;
    
    // Generate loading dots
    for (let i = 0; i < LOADING_COUNT; i++) {
        const progress = (i / LOADING_COUNT + loadingTime) % 1;
        const rc = progress - 0.5; // Center around 0
        const size = (rc * rc) * 4; // Parabolic size
        const x = centerX + rc * totalWidth;
        const y = centerY + Math.sin(loadingTime * 2 + i * 0.5) * 5; // Vertical wave
        
        // Calculate opacity and color
        const opacity = Math.max(0, 1 - size);
        const hue = (progress * 360 + loadingTime * 120) % 360; // Rotating hue
        const color = `hsl(${hue}, 100%, 50%)`;
        
        // Choose character based on size
        let char = ' ';
        if (size < 0.1) {
            char = '•';
        } else if (size < 0.3) {
            char = 'o';
        } else if (size < 0.6) {
            char = 'O';
        } else if (size < 0.9) {
            char = '●';
        } else {
            char = '█';
        }
        
        // Draw the loading dot
        if (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT) {
            setChar(x, y, char, color);
            
            // Add some glow effect for larger dots
            if (size > 0.5) {
                for (let dx = -1; dx <= 1; dx++) {
                    for (let dy = -1; dy <= 1; dy++) {
                        if (dx === 0 && dy === 0) continue;
                        const glowX = x + dx;
                        const glowY = y + dy;
                        if (glowX >= 0 && glowX < WIDTH && glowY >= 0 && glowY < HEIGHT) {
                            const glowChar = grid[glowY * WIDTH + glowX];
                            if (glowChar === ' ') {
                                setChar(glowX, glowY, '.', color);
                            }
                        }
                    }
                }
            }
        }
    }
    
    // Add some trailing effects
    for (let i = 0; i < LOADING_COUNT; i++) {
        const progress = (i / LOADING_COUNT + loadingTime - 0.1) % 1;
        if (progress > 0.9) {
            const rc = progress - 0.5;
            const x = centerX + rc * totalWidth;
            const y = centerY + Math.sin(loadingTime * 2 + i * 0.5) * 5;
            
            if (x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT) {
                setChar(x, y, '·', '#666666');
            }
        }
    }
}

// --- Main Animation Loop ---
function loop(timestamp) {
    lastTime = timestamp;

    if (WIDTH > 0 && HEIGHT > 0) {
        switch (currentScene) {
            case 'Cube':
                updateCube(timestamp);
                break;
            case 'Matrix':
                updateMatrix(timestamp);
                break;
            case 'ChaoticGlitch': 
                updateChaoticGlitch();
                break;
            case 'WaveGlitch': 
                updateWaveGlitch(timestamp);
                break;
            case 'Mountain': 
                updateMountain(timestamp);
                break;
            case 'Topoflow':
                updateTopoflow(timestamp);
                break;
            case 'Colorpulse':
                updateColorPulse(timestamp);
                break;
            case 'Matrixtopo': 
                updateMatrixTopoFlow(timestamp);
                break;
            case 'Voxel':
                updateVoxel(timestamp);
                break;
            case 'Sparklines': 
                updateSparklines(timestamp);
                break;
            case 'Loading': 
                updateLoading(timestamp);
                break;
            case 'Pulsefield': 
                updatePulseField(timestamp);
                break;
            case 'Digitalrain': 
                updateDigitalRain(timestamp);
                break;
            case 'Progress': 
                updateProgressBars(timestamp);
                break;
            case 'Spinner': 
                updateSpinner(timestamp);
                break;
            case 'Typing': 
                updateTypewriter(timestamp);
                break;
            case 'Crystal': 
                updateCrystalMatrix(timestamp);
                break;
            case 'Torus': 
                updateTorus(timestamp);
                break;
            case 'Plasma': 
                updatePlasma(timestamp);
                break;
            case 'Vortex': 
                updateVortex(timestamp);
                break;
            case 'VortexTunnel': 
                updateVortexTunnel(timestamp);
                break;
            case 'Sine': 
                updateSine(timestamp);
                break;
            case 'Starfield': 
                updateStarfield(timestamp);
                break;
            case 'Ripples': 
                updateRipples(timestamp);
                break;
            case 'Plane3D': 
                updatePlane3D(timestamp);
                break;
            case 'Diagonal': 
                updateDiagonal(timestamp);
                break;
            case 'Wavy': 
                updateWavy(timestamp);
                break;
            case 'Checker': 
                updateChecker(timestamp);
                break;
            case 'Spiral': 
                updateSpiral(timestamp);
                break;
            case 'Streamfall': 
                updateStreamfall(timestamp);
                renderStreamfall();
                return; // Skip the general drawGrid() call
            case 'BinaryRain': 
                updateBinaryRain(timestamp);
                break;
        }
        drawGrid();
    }

    animationFrameId = requestAnimationFrame(loop);
}

/**
 * Stops the current scene and starts a new one, managing controls and styling.
 */
function switchScene(sceneName, resetAnimation = true) {
    // Clean up controls from previous scene
    cleanupVoxelMouseControl();
    
    if (resetAnimation && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    currentScene = sceneName;
    
    // --- Active State Management ---
    const buttons = document.querySelectorAll('.scene-button');
    const ACTIVE_CLASS = ['bg-cyan-900/50', 'border-cyan-400', 'text-cyan-400'];

    buttons.forEach(btn => {
        btn.classList.remove(...ACTIVE_CLASS, 'bg-cyan-900/50', 'border-cyan-400', 'text-cyan-400');
        if (btn.id !== 'btn-shading-toggle') {
            btn.classList.add('bg-black', 'text-white', 'border-gray-700', 'hover:bg-gray-800');
        }
    });

    const targetId = 'btn-' + sceneName.toLowerCase(); 
    const activeButton = document.getElementById(targetId);
    if (activeButton) {
        activeButton.classList.remove('bg-black', 'text-white', 'border-gray-700', 'hover:bg-gray-800');
        activeButton.classList.add(...ACTIVE_CLASS);
    }
    
    const shadingToggle = document.getElementById('btn-shading-toggle');
    shadingToggle.style.display = 'none';

    // --- Scene Initialization and Styling ---
    switch (sceneName) {
        case 'Voxel':
            asciiOutput.style.color = '#7CFC00';
            asciiOutput.style.backgroundColor = '#1a1a1a';
            initVoxel(); 
            setupVoxelMouseControl(); 
            shadingToggle.style.display = 'block';
            toggleVoxelShading(); 
            toggleVoxelShading(); // Run twice to reset state to simple
            break;
        case 'ChaoticGlitch':
        case 'WaveGlitch':
            asciiOutput.style.color = '#FFFFFF'; 
            asciiOutput.style.backgroundColor = '#1a1a1a';
            break;
        case 'Matrix':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#1a1a1a';
            initMatrix(); 
            break;
        case 'Sparklines': 
            asciiOutput.style.color = '#FFFF00';
            asciiOutput.style.backgroundColor = '#1a1a1a';
            initSparklines(); 
            break;
        case 'Loading':
            asciiOutput.style.color = '#FFFFFF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Pulsefield':
            asciiOutput.style.color = '#FFFFFF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Digitalrain':
            asciiOutput.style.color = '#FFFFFF';
            asciiOutput.style.backgroundColor = '#000000';
            initParticleStorm();
            break;
        case 'Progress':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#000000';
            initProgressBars();
            break;
        case 'Spinner':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Typing':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#000000';
            initTypewriter();
            break;
        case 'Crystal':
            asciiOutput.style.color = '#E6E6FA';
            asciiOutput.style.backgroundColor = '#000000';
            initCrystalMatrix();
            break;
        case 'Torus':
            asciiOutput.style.color = '#0033BB';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Plasma':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Vortex':
            asciiOutput.style.color = '#00FFFF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'VortexTunnel':
            asciiOutput.style.color = '#6496FF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Sine':
            asciiOutput.style.color = '#FF5050';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Starfield':
            asciiOutput.style.color = '#FFFF00';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Ripples':
            asciiOutput.style.color = '#00C8C8';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Plane3D':
            asciiOutput.style.color = '#B432FF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Diagonal':
            asciiOutput.style.color = '#FF9600';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Wavy':
            asciiOutput.style.color = '#32FF96';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Checker':
            asciiOutput.style.color = '#FFFFFF';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Spiral':
            asciiOutput.style.color = '#FF64C8';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        case 'Streamfall':
            asciiOutput.style.color = '#00ff00';
            asciiOutput.style.backgroundColor = '#000000';
            initStreamfall();
            break;
        case 'BinaryRain':
            asciiOutput.style.color = '#00FF00';
            asciiOutput.style.backgroundColor = '#000000';
            break;
        default: // Cube, Vortex, Mountain, Topoflow, Colorpulse, Matrixtopo
            asciiOutput.style.color = '#00FFFF';
            asciiOutput.style.backgroundColor = '#1a1a1a';
            if (['Mountain', 'Topoflow', 'Matrixtopo'].includes(sceneName)) {
                initTopoMap();
            }
    }

    if (resetAnimation) {
        clearGrid();
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(loop);
    }
}

// --- Initialization and Resize Handlers ---
document.addEventListener('DOMContentLoaded', () => {
    // Event listeners for scene switching buttons
    document.getElementById('btn-cube').addEventListener('click', () => switchScene('Cube'));
    document.getElementById('btn-vortex').addEventListener('click', () => switchScene('Vortex'));
    document.getElementById('btn-matrix').addEventListener('click', () => switchScene('Matrix'));
    document.getElementById('btn-chaoticglitch').addEventListener('click', () => switchScene('ChaoticGlitch'));
    document.getElementById('btn-waveglitch').addEventListener('click', () => switchScene('WaveGlitch'));
    document.getElementById('btn-mountain').addEventListener('click', () => switchScene('Mountain'));
    document.getElementById('btn-topoflow').addEventListener('click', () => switchScene('Topoflow'));
    document.getElementById('btn-colorpulse').addEventListener('click', () => switchScene('Colorpulse'));
    document.getElementById('btn-matrixtopo').addEventListener('click', () => switchScene('Matrixtopo')); 
    document.getElementById('btn-voxel').addEventListener('click', () => switchScene('Voxel')); 
    document.getElementById('btn-sparklines').addEventListener('click', () => switchScene('Sparklines'));
    document.getElementById('btn-loading').addEventListener('click', () => switchScene('Loading'));
    document.getElementById('btn-pulsefield').addEventListener('click', () => switchScene('Pulsefield'));
    document.getElementById('btn-digitalrain').addEventListener('click', () => switchScene('Digitalrain'));
    document.getElementById('btn-progress').addEventListener('click', () => switchScene('Progress'));
    document.getElementById('btn-spinner').addEventListener('click', () => switchScene('Spinner'));
    document.getElementById('btn-typing').addEventListener('click', () => switchScene('Typing'));
    document.getElementById('btn-crystal').addEventListener('click', () => switchScene('Crystal'));
    document.getElementById('btn-torus').addEventListener('click', () => switchScene('Torus'));
    document.getElementById('btn-plasma').addEventListener('click', () => switchScene('Plasma'));
    document.getElementById('btn-vortex-tunnel').addEventListener('click', () => switchScene('VortexTunnel'));
    document.getElementById('btn-sine').addEventListener('click', () => switchScene('Sine'));
    document.getElementById('btn-starfield').addEventListener('click', () => switchScene('Starfield'));
    document.getElementById('btn-ripples').addEventListener('click', () => switchScene('Ripples'));
    document.getElementById('btn-3dplane').addEventListener('click', () => switchScene('Plane3D'));
    document.getElementById('btn-diagonal').addEventListener('click', () => switchScene('Diagonal'));
    document.getElementById('btn-wavy').addEventListener('click', () => switchScene('Wavy'));
    document.getElementById('btn-checker').addEventListener('click', () => switchScene('Checker'));
    document.getElementById('btn-spiral').addEventListener('click', () => switchScene('Spiral'));
    document.getElementById('btn-streamfall').addEventListener('click', () => switchScene('Streamfall'));
    
    // 50 New Effects Event Listeners
    document.getElementById('btn-binaryrain').addEventListener('click', () => switchScene('BinaryRain'));
    
    // Toggle button listener
    document.getElementById('btn-shading-toggle').addEventListener('click', toggleVoxelShading);

    // Set up resize listener
    window.addEventListener('resize', resizeGrid);
    
    // Initial calculation and start the default scene (Cube)
    resizeGrid(); 

    if (!animationFrameId) {
        switchScene(currentScene); 
    }
});
