import {build} from 'esbuild';
import {mkdir, writeFile, copyFile, access} from 'node:fs/promises';

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

const result = await build({
  entryPoints: ['src/preview.tsx'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2022',
  outfile: 'preview.js',
  loader: {'.woff2': 'dataurl'},
  write: false,
  define: {'process.env.NODE_ENV': '"production"'},
  legalComments: 'none',
});
const js = result.outputFiles.find((f) => f.path.endsWith('.js')).text.replaceAll('</script', '<\\/script');
const css = result.outputFiles.find((f) => f.path.endsWith('.css')).text;

await mkdir('dist', {recursive:true});
await writeFile(
  'dist/index.html',
  `<!doctype html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>哈基米剪视频 · Gemini 4</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`,
);

if (await exists('public/soundtrack-full.m4a')) {
  await mkdir('dist/assets', {recursive: true});
  await copyFile('public/soundtrack-full.m4a', 'dist/assets/soundtrack-full.m4a');
}
if (await exists('public/claude-clip.mp4')) {
  await mkdir('dist/assets', {recursive: true});
  await copyFile('public/claude-clip.mp4', 'dist/assets/claude-clip.mp4');
}

console.log('已生成单文件离线预览 dist/index.html，可直接用浏览器打开，无需服务器。');
