# 哈基米剪视频 · Gemini 4（Remotion 纯代码动画）

![封面预览](docs/cover-16x9.png)

> **小克能写代码 30 秒剪视频？哈基米也能做得到！**

用 **React + 纯矢量 SVG + Remotion** 从零编排的 **39 秒 1080p 手绘风剪辑动效短片**（含 **16:9 封面合成** 与 **单文件离线交互播放器**）。

画面全程 100% 由代码逐帧计算，无预渲染视频贴图、无外部图片依赖；任何一帧都能任意跳转、倒放和无损放大到 1080p / 4K 渲染。

---

## 视频亮点

| 画面 | 看点 |
| --- | --- |
| ![翻跃踩 Ctrl+Z 弹飞错字](docs/preview-ctrlz.png) | **中轴视觉聚焦 + 360° 翻跃踩扁 `Ctrl+Z`**：打出红波浪错字「前方高能预敬」后，哈基米跳到屏幕中轴空中翻跃踩扁巨大 `Ctrl+Z` 键帽，手机里的错字「敬」直接被弹飞出画。 |
| ![星光念力调参 + 饱和度爆表](docs/preview-overload.png) | **星光念力魔法 + 饱和度爆表名场面**：用 Gemini 蓝紫星光念力光束替代传统机械臂；猛拉饱和度冲顶 `爆表!!` 时光束炸成红金电弧，全屏霓虹过曝，墨镜从天而降吐槽 `……太亮了`。 |
| ![社媒互动片尾](docs/preview-outro.png) | **完整 39 秒社媒包装**：6s 片头 Hook（围观小克 → 燃魂宣言 `看好了!`）+ 30s 高燃剪辑正片（代码终端、空位磁吸、短手美工刀双斩扔垃圾桶、跳投三连转场与全屏 RGB 故障、120 BPM 律动舞步、`99.999% BONK!`）+ 3s 点赞/收藏/关注互动彩蛋。 |

---

## 快速开始

需要 **Node.js 22.18+** 与 npm。

```bash
npm ci
npm run check
npm run build
```

执行 `npm run build` 后会生成**完全独立的单文件** `dist/index.html`，直接双击用浏览器打开即可播放（支持播放/暂停、进度拖动、重播、0.5×–3× 倍速；空格键切换播放）。

### 启动可视化时间轴调试（Remotion Studio）

```bash
npm start
```

### 渲染 1080p 视频与 16:9 封面

```bash
# 渲染 39 秒 1920×1080 / 30fps 成片（delivery/gemini-video-editing-1080p.mp4）
npm run render

# 导出 1920×1080 16:9 封面图（delivery/cover-16x9.png）
npm run cover

# 校验尺寸、帧率、1170 帧完整性与解码（需要本机安装 ffmpeg / ffprobe）
npm run verify
```

> **macOS 提示**：如果本机已安装 Google Chrome，可复用本机浏览器跳过 Remotion 下载 Chrome Headless Shell：
> ```bash
> npm run render -- --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
> ```

---

## 挂载自己的配乐 / 片头画中画（可选）

为保证开源仓库零版权风险，本仓库**不包含第三方音轨与参考视频**，默认以纯矢量动画（含片头纯矢量版小克预览）+ 静音模式开箱运行。

如果你想给自己渲染的版本加上自定义 BGM 或自定义片头画中画视频，把文件放进 `public/`，渲染时通过 `--props` 传入文件名即可：

```bash
# 例如将你的配乐放到 public/my-bgm.m4a
npx remotion render src/index.ts GeminiVideoEditing delivery/out.mp4 \
  --codec=h264 --crf=18 \
  --props='{"audioSrc":"my-bgm.m4a"}'

# 同时指定片头画中画视频（放进 public/my-clip.mp4）
npx remotion render src/index.ts GeminiVideoEditing delivery/out.mp4 \
  --codec=h264 --crf=18 \
  --props='{"audioSrc":"my-bgm.m4a","claudeSrc":"my-clip.mp4"}'
```

---

## 目录结构

| 路径 | 职责 |
| --- | --- |
| `src/Film.tsx` | 39 秒全片总合成（片头 / 正片 / 片尾串联、手机预览、全屏 RGB 故障与纸纹） |
| `src/timeline.ts` | 120 BPM 节拍时钟、弹簧缓动、震屏系统与全片镜头状态机（纯函数、可逆向跳转） |
| `src/components/Drawing.tsx` | 主角四芒星小精灵（10 种表情、舞步、短手握刀）、星光念力光束、烟尘、美工刀、垃圾桶 |
| `src/components/Editor.tsx` | 剪辑软件界面、实时联动滑条、分段拆切轨道与全段互动表演 |
| `src/components/Artwork.tsx` | 夜景（含流星）、拉面、柴犬、迪斯科舞池四种纯矢量场景与渐变定义 |
| `src/components/Intro.tsx` | 0–6s 社媒片头 Hook（支持纯矢量预览与可选真实画中画） |
| `src/components/Outro.tsx` | 36–39s 社媒片尾彩蛋（点赞 / 收藏 / 关注手绘互动卡） |
| `src/components/Cover.tsx` | 16:9 爆款封面图合成（`Cover16x9`） |
| `src/preview.tsx` | 独立离线 HTML 播放器 |
| `public/handwriting.woff2` | 霞鹜文楷 TC（SIL OFL）274 字子集 |

---

## 致谢与许可

- 原创意参考自 [Motion Face · claude_剪视频过程motion](https://motionface.cc/?recording=e3ee409a-50f7-4b4a-af27-288226e47a57)，基础工程结构参考自开源仓库 [WiseWong6/claude-video-editing-remotion](https://github.com/WiseWong6/claude-video-editing-remotion)（MIT），在此基础上重写了角色形象、物理动效、全屏故障、滑条实时联动、星光念力、片头片尾包装与 1080p 封面合成。
- 代码采用 [MIT License](LICENSE) 开源；字体遵循 [SIL OFL 1.1](public/OFL.txt)；[Remotion](https://www.remotion.dev/license) 个人与 3 人以内团队免费，商业大团队使用请遵循其官方许可。
