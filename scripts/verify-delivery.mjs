import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

const file = process.argv[2] ?? 'delivery/gemini-video-editing-1080p.mp4';
const meta = JSON.parse(
  execFileSync(
    'ffprobe',
    ['-v', 'error', '-count_frames', '-show_entries', 'format=duration:stream=codec_type,width,height,r_frame_rate,nb_read_frames', '-of', 'json', file],
    {encoding: 'utf8'},
  ),
);
const video = meta.streams.find((s) => s.codec_type === 'video');
const hasAudio = meta.streams.some((s) => s.codec_type === 'audio');
assert.ok(video);
assert.equal(video.width, 1920);
assert.equal(video.height, 1080);
assert.equal(video.r_frame_rate, '30/1');
assert.equal(Number(video.nb_read_frames), 1170);
assert.ok(Math.abs(Number(meta.format.duration) - 39) < 0.15);
execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'null', '-'], {stdio: 'pipe'});
console.log(`通过：1920×1080，30 帧/秒，1170 帧，39 秒（${hasAudio ? '包含音轨' : '纯画面静音版'}）；整段解码无错误。`);
