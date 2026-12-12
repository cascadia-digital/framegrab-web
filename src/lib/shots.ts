// Every image on the site comes through here, by filename.
// Real captures go in src/assets/shots/. Until one exists, its stand-in in src/assets/shots-temp/ is used,
// so dropping the real file in is the whole swap. Delete shots-temp/ once every file has its real version.
import type { ImageMetadata } from 'astro';

const real = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.{png,jpg,gif}', { eager: true });
const temp = import.meta.glob<{ default: ImageMetadata }>('../assets/shots-temp/*.{png,jpg,gif}', { eager: true });

export function shot(file: string): ImageMetadata {
    const found = real[`../assets/shots/${file}`] ?? temp[`../assets/shots-temp/${file}`];
    if (!found) throw new Error(`Missing image ${file} (looked in src/assets/shots and src/assets/shots-temp)`);
    return found.default;
}

export function hasShot(file: string): boolean {
    return Boolean(real[`../assets/shots/${file}`] ?? temp[`../assets/shots-temp/${file}`]);
}

/** The still-*.png files, in name order (real ones if any exist, otherwise the stand-ins). */
export function stills(): ImageMetadata[] {
    const pick = (set: typeof real) => Object.entries(set)
        .filter(([path]) => /\/still-[^/]+\.png$/.test(path))
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, mod]) => mod.default);
    const own = pick(real);
    return own.length ? own : pick(temp);
}

/** True while any of these files is still a stand-in. */
export const usingStandIns = (files: string[]) => files.some((file) => !real[`../assets/shots/${file}`]);
