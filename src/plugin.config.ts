/**
 * Plugin configuration.
 */
export default {
    /**
     * Custom element prefix, must be unique
     */
    ce_prefix: 'speed-pitch-control',
    identifier: 'org.cider.speed-pitch-control',
    name: 'Speed & Pitch Controller',
    description: 'Control playback speed and pitch independently or link them together.',
    version: '1.0.0',
    author: 'Cider Community',
    repo: 'https://github.com/ciderapp/plugin-template',
    entry: {
        'plugin.js': {
            type: 'main',
        }
    }
}