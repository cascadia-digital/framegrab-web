// Renders og/og.html to public/og.png (1200 × 630) with headless Chrome.
// The page's screenshot is the real app-main.png when it exists, else its stand-in.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const real = join(root, 'src/assets/shots/app-main.png');
const shot = existsSync(real) ? real : join(root, 'src/assets/shots-temp/app-main.png');

const page = join(root, 'og/.og-render.html');
writeFileSync(page, readFileSync(join(root, 'og/og.html'), 'utf8').replace('SHOT', `file://${shot}`));
try {
    execFileSync(chrome, [
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        '--window-size=1200,630', '--virtual-time-budget=4000', '--allow-file-access-from-files',
        `--screenshot=${join(root, 'public/og.png')}`, `file://${page}`,
    ], { stdio: 'ignore' });
} finally {
    rmSync(page, { force: true });
}
console.log(`public/og.png rendered from ${shot.replace(root + '/', '')}`);
