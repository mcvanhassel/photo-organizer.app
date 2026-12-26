// Run only when replacing the checked-in media. No end-user photos or system paths.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const site = fileURLToPath(new URL('../', import.meta.url));
const app = join(site, '../media-organizer');
const release = join(app, 'app-store/2.0.0');
const media = join(site, 'assets/media');
const locales = ['en-US', 'nl-NL', 'de-DE', 'fr-FR', 'es-ES', 'it'];
const shots = ['01-organized', '03-duplicates', '04-inspector', '05-events', '06-takeout', '07-copied'];
const clips = { preview: 'App-Preview-V2', 'preview-conflicts': 'Find-Duplicates' };

for (const locale of locales) {
  const dir = join(media, locale.split('-')[0]);
  mkdirSync(dir, { recursive: true });
  for (const shot of shots) {
    const src = join(release, 'screenshots/full', locale, `${shot}.png`);
    // Drop the store headline and mat, keeping the entire application window.
    const id = shot.slice(3);
    for (const width of id === 'organized' ? [960, 2048] : [1808]) {
      const suffix = width === 960 ? '-small' : '';
      execFileSync('cwebp', ['-quiet', '-crop', '80', '196', '2720', '1530', '-resize', String(width), '0',
        '-q', '91', '-sharp_yuv', '-metadata', 'none', src, '-o', join(dir, `${id}${suffix}.webp`)]);
    }
  }
  for (const id of Object.keys(clips)) {
    const srt = readFileSync(join(release, 'captions', `${id}.${locale}.srt`), 'utf8');
    writeFileSync(join(dir, `${id}.vtt`), `WEBVTT\n\n${srt.trimEnd().replace(/(\d\d:\d\d:\d\d),/g, '$1.')}\n`);
  }
}

function ffmpeg(...args) {
  execFileSync('ffmpeg', ['-v', 'error', '-nostdin', '-y', ...args], { stdio: 'inherit' });
}
ffmpeg('-i', join(release, 'screenshots/full/en-US/01-organized.png'), '-vf', 'scale=1200:750,crop=1200:630:0:0',
  '-frames:v', '1', '-q:v', '2', join(media, 'share.jpg'));
for (const [id, source] of Object.entries(clips)) {
  ffmpeg('-i', join(app, 'out', `Photo-Organizer-${source}.mp4`), '-map_metadata', '-1', '-vf', 'scale=1440:810',
    '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    '-c:a', 'aac', '-b:a', '96k', join(media, `${id}.mp4`));
}
