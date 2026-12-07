# 素材与许可说明

本仓库坚持**纯代码零版权风险开源**，所有画面（主角四芒星小精灵、剪辑软件界面、四段素材、特效、封面、片头矢量画中画与片尾互动按钮）均由 React / SVG 逐帧实时生成，**不包含任何第三方音轨或参考视频文件**。

- `handwriting.woff2`（56 KB）：霞鹜文楷繁体版（[LXGW WenKai TC](https://github.com/google/fonts/tree/main/ofl/lxgwwenkaitc)）常规字重的字符子集，覆盖本仓库全部 274 个中英文及符号字形，遵循随附的 [SIL OFL 1.1](OFL.txt) 开源字体许可。如需修改文案并添加子集之外的汉字，可从 Google Fonts 获取完整字库或重新生成子集替换此文件。
- 音频与外部画中画（可选）：仓库默认以**纯画面静音版**与**纯矢量小克预览**零依赖运行；如需挂载你自己的配乐或片头视频，可在渲染时通过 `--props` 传入 `audioSrc` / `claudeSrc`（见根级 `README.md`）。
