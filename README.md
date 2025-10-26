# Speed & Pitch Controller Plugin for Cider

A powerful Cider plugin that gives you complete control over playback speed and pitch. Change the tempo of your music while keeping the pitch natural, or let the pitch shift for that classic "chipmunk" or "slowed and reverb" effect.

## Features

- **Speed Control**: Adjust playback speed from 0.25x (quarter speed) to 2.0x (double speed)
- **Pitch Control**: Choose between two modes:
  - **Independent Mode**: Pitch stays at normal level regardless of speed (preservesPitch enabled)
  - **Linked Mode**: Pitch changes automatically with speed for creative effects (preservesPitch disabled)
- **Quick Access**: Convenient button (⏩) in the top-right chrome for instant access
- **Settings Integration**: Full settings page in Cider's plugin settings
- **Persistent Settings**: Your preferences are saved and restored between sessions
- **Real-time Updates**: Changes apply instantly to the currently playing track
- **Visual Feedback**: Clear display of current speed and pitch settings

## Installation

### For Cider 3.15

1. **From Built Plugin**:
   - Download or build the plugin (see Building section)
   - Copy the `dist` folder contents to your Cider plugins directory:
     - **Windows**: `%APPDATA%\C2Windows\plugins\org.cider.speed-pitch-control\`
     - **macOS**: `~/Library/Application Support/sh.cider.electron/plugins/org.cider.speed-pitch-control/`
     - **Linux**: `~/.config/sh.cider.electron/plugins/org.cider.speed-pitch-control/`
   - Restart Cider or reload plugins

2. **From Source (Development)**:
   - Clone this repository
   - Run `npm install`
   - Run `npm run dev`
   - In Cider, enable "Enable Vite" from the main menu
   - Cider will connect to the development server

## Building

```bash
# Install dependencies
npm install

# Build the plugin
npm run build

# The built plugin will be in the dist/ directory
```

## Usage

### Accessing the Controls

1. **Via Chrome Button**: Click the ⏩ button in the top-right corner of Cider
2. **Via Settings**: Go to Cider Settings > Plugins > Speed & Pitch Controller

### Speed Control

Use the speed slider to adjust playback speed:
- **0.25x**: Quarter speed (very slow)
- **0.5x**: Half speed
- **1.0x**: Normal speed (default)
- **1.5x**: 1.5x speed
- **2.0x**: Double speed

The percentage display shows your current speed setting.

### Pitch Control

Toggle between two pitch modes:

- **Independent** (default): Pitch remains at normal level
  - Best for: Learning songs, slowing down complex passages, speeding up podcasts
  - The audio maintains natural pitch regardless of playback speed

- **Linked to Speed**: Pitch changes with speed
  - Best for: Creative effects, nightcore, slowed + reverb style
  - When speed increases, pitch goes up (chipmunk effect)
  - When speed decreases, pitch goes down (deeper, slower sound)
  - Displays the pitch shift in semitones

### Reset Button

Click the "Reset" button to instantly return both speed and pitch to default values:
- Speed: 1.0x (normal)
- Pitch: Independent mode

## Technical Details

### How It Works

This plugin uses the Web Audio API's HTMLMediaElement properties:
- `playbackRate`: Controls the playback speed
- `preservesPitch`: Determines whether pitch should be preserved or change with speed

The plugin integrates with Cider's audio system through the PluginKit API, accessing the underlying audio element and modifying its playback properties in real-time.

### Browser Compatibility

The `preservesPitch` property is supported in:
- Chrome/Edge 86+
- Firefox 73+
- Safari 15+

Cider 3.15 uses Electron which includes a modern Chromium version, ensuring full compatibility.

### Configuration Storage

Settings are stored using Cider's plugin configuration system:
- `speed`: Current playback speed (number, default: 1.0)
- `pitchLinked`: Whether pitch is linked to speed (boolean, default: false)

## Development

### Project Structure

```
src/
├── components/
│   └── SpeedPitchControl.vue  # Main UI component
├── utils/
│   └── audioController.ts      # Audio manipulation logic
├── main.ts                     # Plugin entry point
└── plugin.config.ts            # Plugin metadata
```

### Key Files

- **audioController.ts**: Handles all audio element interactions
  - Finds and manages the audio element
  - Provides methods for setting speed and pitch
  - Includes safety checks and error handling

- **SpeedPitchControl.vue**: The UI component
  - Responsive design with sliders and controls
  - Real-time feedback and visual indicators
  - Integrates with Cider's styling system

- **main.ts**: Plugin initialization
  - Registers custom elements
  - Sets up configuration
  - Adds chrome button and settings integration

### Making Changes

1. Modify the source files as needed
2. Run `npm run dev` for hot reload during development
3. Test in Cider with Vite mode enabled
4. Run `npm run build` to create production build
5. Test the built plugin in production mode

## Use Cases

### Music Learning
- Slow down complex passages (0.5x-0.75x) with preserved pitch
- Learn fast guitar solos or intricate melodies
- Practice along with recordings at your own pace

### Podcast/Audiobook Acceleration
- Speed up content (1.25x-2.0x) while maintaining natural voice pitch
- Save time on long-form content
- Still understand everything clearly

### Creative Effects
- Enable "Linked to Speed" for nightcore (1.5x-2.0x)
- Create slowed + reverb vibes (0.5x-0.75x)
- Experimental sound design

### DJ/Production Reference
- Match tempos for mixing practice
- Analyze songs at different speeds
- Quick tempo changes without switching DAWs

## Troubleshooting

### Plugin doesn't appear in Cider
- Ensure you've copied the files to the correct plugins directory
- Check that the folder is named `org.cider.speed-pitch-control`
- Restart Cider completely

### Controls don't work
- Wait a moment after starting playback (audio element needs to initialize)
- Check the browser console for error messages
- Ensure you're running Cider 3.15 or later

### Speed changes but pitch doesn't
- The "Linked to Speed" checkbox must be enabled for pitch to change
- Some audio formats may behave differently
- Try toggling the pitch mode on and off

### Settings don't persist
- Ensure Cider has write permissions to its config directory
- Try resetting settings and applying new values
- Check Cider's logs for configuration errors

## Known Limitations

- Speed range is limited to 0.25x-2.0x (browser limitation)
- Some audio sources may not support all features
- Pitch shifting in "Linked" mode is limited to what playbackRate can achieve
- Extreme speed values (below 0.5x or above 2.0x) may affect audio quality

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## Credits

- Built with [Cider PluginKit](https://github.com/ciderapp/pluginkit)
- Uses Vue 3, TypeScript, and Vite
- Based on the [Cider Plugin Template](https://github.com/ciderapp/plugin-template)

## License

This plugin is provided as-is for use with Cider. See the repository license for details.

## Version History

### 1.0.0 (2025-10-26)
- Initial release
- Speed control from 0.25x to 2.0x
- Independent and linked pitch modes
- Chrome button quick access
- Settings page integration
- Persistent configuration
- Real-time audio manipulation

---

**Made with ❤️ for the Cider community**

For more Cider plugins and resources, visit [Cider Collective](https://cider.sh/)
