// npm run build: turns src/ and media/ into the finished site in dist/.
// Each clip in media/ holds the colours on top and the transparency underneath.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process'), ffmpeg = require('@ffmpeg-installer/ffmpeg').path, { all } = require('./lib');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist');
const CLEAR = '[0]split[a][b];[a]crop=iw:ih/2:0:0,format=yuv420p[c];[b]crop=iw:ih/2:0:ih/2,format=gray,lutyuv=y=\'if(lt(val,20),0,val)\'[m];[c][m]alphamerge,format=yuva420p';
function make(args) { const r = spawnSync(ffmpeg, ['-y', '-loglevel', 'error', ...args]); if (r.status !== 0) throw new Error(String(r.error || r.stderr)); }

fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist, { recursive: true });
fs.cpSync(path.join(root, 'fonts'), path.join(dist, 'fonts'), { recursive: true });
for (const e of all()) {
  const src = path.join(root, 'media', e.id + '.webm'), dir = path.join(dist, 'files', e.id), out = path.join(dir, e.id), t = Date.now(); fs.mkdirSync(dir, { recursive: true });
  const [w, h] = e.big ? [720, 360] : e.wide ? [630, 420] : [480, 480], bg = `color=${e.bg.replace('#', '0x')}:s=${w}x${h}:r=25`;
  const solid = `${CLEAR}[f];${bg}[bg];[bg][f]overlay=shortest=1:format=rgb`;
  make(['-ss', String((e.still ?? 0.55) * e.loop), '-i', src, '-filter_complex', CLEAR, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '84', path.join(dir, 'still.webp')]);
  for (const [q, s] of [[68, 1], [50, 1], [50, 0.8], [36, 0.75]]) {
    make(['-i', src, '-filter_complex', `${CLEAR},scale=${2 * Math.round(w * s / 2)}:-2:flags=lanczos`, '-c:v', 'libwebp_anim', '-quality', String(q), '-compression_level', '2', '-loop', '0', '-an', out + '.webp']);
    if (fs.statSync(out + '.webp').size < 1.7e6) break;
  }
  make(['-i', src, '-filter_complex', `${solid},format=yuv420p`, '-c:v', 'libx264', '-crf', '21', '-preset', 'veryfast', '-movflags', '+faststart', '-an', out + '.mp4']);
  for (const [fps, s, colours] of [[16.667, 0.75, 128], [12.5, 0.7, 96], [12.5, 0.6, 64]]) {
    make(['-i', src, '-filter_complex', `${solid},fps=${fps},scale=${2 * Math.round(w * s / 2)}:-2:flags=lanczos,split[x][y];[x]palettegen=max_colors=${colours}:stats_mode=diff[p];[y][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`, '-loop', '0', out + '.gif']);
    if (fs.statSync(out + '.gif').size < 1.6e6) break;
  }
  console.log(`${e.id}: ${['webp', 'gif', 'mp4'].map((x) => x + ' ' + Math.round(fs.statSync(out + '.' + x).size / 1024) + ' KB').join(', ')} in ${((Date.now() - t) / 1000).toFixed(1)}s`);
}
require('./site.js');
