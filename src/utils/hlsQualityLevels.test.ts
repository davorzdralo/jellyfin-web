import { describe, expect, it } from 'vitest';

import { getHlsQualityMenuItems, getHlsQualitySecondaryText } from './hlsQualityLevels';

describe('getHlsQualityMenuItems', () => {
    const levels = [
        { index: 0, height: 1080, width: 1920, bitrate: 6000000, name: '1080p' },
        { index: 1, height: 720, width: 1280, bitrate: 3200000, name: '720p' },
        { index: 2, height: 480, width: 854, bitrate: 1800000, name: '480p' }
    ];

    it('puts Auto first and fixed HLS levels from highest to lowest', () => {
        const items = getHlsQualityMenuItems(levels, { isAuto: true, currentLevel: -1 });

        expect(items.map(item => item.name)).toEqual(['Auto', '1080p', '720p', '480p']);
        expect(items.map(item => item.id)).toEqual(['-1', '0', '1', '2']);
    });

    it('marks Auto selected when hls.js is in adaptive mode', () => {
        const items = getHlsQualityMenuItems(levels, { isAuto: true, currentLevel: -1 });

        expect(items[0].selected).toBe(true);
        expect(items.slice(1).every(item => item.selected !== true)).toBe(true);
    });

    it('marks the fixed HLS level selected when automatic mode is disabled', () => {
        const items = getHlsQualityMenuItems(levels, { isAuto: false, currentLevel: 1 });

        expect(items.find(item => item.id === '1')?.selected).toBe(true);
        expect(items.find(item => item.id === '-1')?.selected).toBeUndefined();
    });
});

describe('getHlsQualitySecondaryText', () => {
    const levels = [
        { index: 0, height: 1080, width: 1920, bitrate: 6000000, name: '1080p' },
        { index: 1, height: 720, width: 1280, bitrate: 3200000, name: '720p' }
    ];

    it('shows Auto by default', () => {
        expect(getHlsQualitySecondaryText(levels, { isAuto: true, currentLevel: -1 })).toBe('Auto');
    });

    it('shows the active adaptive level when Auto has selected one', () => {
        expect(getHlsQualitySecondaryText(levels, { isAuto: true, currentLevel: 1 })).toBe('Auto (720p)');
    });

    it('shows the selected fixed level name', () => {
        expect(getHlsQualitySecondaryText(levels, { isAuto: false, currentLevel: 1 })).toBe('720p');
    });
});
