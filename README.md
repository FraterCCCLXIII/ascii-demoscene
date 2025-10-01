# ASCII Demoscene

A collection of ASCII art animations and demoscene effects.

## Digital Streamfall

An interactive ASCII art animation featuring flowing streams of colored characters that move horizontally across the screen. The animation uses:

- **Dynamic color palette**: Cyan, yellow, red, fuchsia, orange, teal, and white
- **Organic flow patterns**: Characters flow from left to right with natural fading
- **Real-time animation**: 40 FPS smooth animation using requestAnimationFrame
- **Responsive design**: Adapts to different screen sizes with Tailwind CSS

### Features

- Horizontal stream flow with color inheritance
- Organic sprouting of new streams
- Intensity-based opacity for smooth fading effects
- Monospaced font for perfect character alignment
- Modern UI with gradient title and dark theme

### Running the Project

Simply open `index.html` in a web browser to see the animation in action.

### Technical Details

- **Grid Size**: 70 columns × 40 rows
- **Frame Rate**: 40 FPS
- **Characters**: `|`, `/`, `\`, `█`, `▓`, `▒`, `░`, ` `
- **Animation Logic**: Cellular automata with decay, flow, and sprouting rules
