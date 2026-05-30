export interface HlsQualityLevel {
    index: number;
    height: number | null;
    width: number | null;
    bitrate: number;
    name: string;
}

export interface HlsQualitySelection {
    isAuto: boolean;
    currentLevel: number;
    nextLevel?: number;
}

export interface HlsQualityMenuItem {
    id: string;
    name: string;
    selected?: boolean;
}

export function getHlsQualityMenuItems(
    levels: HlsQualityLevel[],
    selection: HlsQualitySelection | null | undefined,
    autoLabel = 'Auto'
): HlsQualityMenuItem[] {
    const fixedLevels = [...levels].sort((a, b) => {
        const heightDiff = (b.height ?? 0) - (a.height ?? 0);
        if (heightDiff !== 0) {
            return heightDiff;
        }

        return b.bitrate - a.bitrate;
    });

    return [
        {
            id: '-1',
            name: autoLabel,
            selected: selection?.isAuto !== false ? true : undefined
        },
        ...fixedLevels.map(level => ({
            id: level.index.toString(),
            name: level.name,
            selected: selection?.isAuto === false && selection.currentLevel === level.index ? true : undefined
        }))
    ];
}

export function getHlsQualitySecondaryText(
    levels: HlsQualityLevel[],
    selection: HlsQualitySelection | null | undefined,
    autoLabel = 'Auto'
): string | null {
    if (!selection || selection.isAuto) {
        const currentLevelName = selection?.currentLevel == null || selection.currentLevel < 0 ?
            null :
            levels.find(level => level.index === selection.currentLevel)?.name;

        return currentLevelName ? `${autoLabel} (${currentLevelName})` : autoLabel;
    }

    return levels.find(level => level.index === selection.currentLevel)?.name ?? null;
}
