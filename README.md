# 🎄 Galaxy Christmas Tree · 星河粒子圣诞树

电影级氛围的全屏 3D 互动粒子圣诞树：数万颗粒子汇聚成树、金色光带流动、星云散开、烟花秀、主题配色切换、摄像头手势交互、照片挂件与祝福文字。本项目按公开演示站完整复刻为可本地构建、可部署到 GitHub Pages 的 Vite 工程。

## ✨ 功能一览

- **粒子圣诞树**：数万颗发光粒子构成蓬松树形，Bloom 泛光、闪烁与呼吸灯效果。
- **双形态**：树形 ↔ 星云散开，一键切换。
- **烟花秀**：自动编排的烟花绽放序列，支持祝福文字烟花。
- **主题配色**：多套主题（经典绿金、冰蓝、暖霞等）一键切换。
- **画质自适应**：流畅 / 标准 / 精细三档，按设备性能调节粒子规模与渲染分辨率。
- **手势交互**：开启摄像头后可握拳聚树、张掌散星、捏合抓照片、挥手旋转缩放、手势触发烟花秀。
- **照片挂件**：上传照片挂到树上，星云模式下查看，捏合放大。
- **祝福文字**：可编辑称呼、正文与落款；开场后展示祝福信笺。
- **内置音乐**：WebAudio 程序合成的圣诞曲目，可切歌、静音。
- **交互**：拖拽旋转、滚轮 / 双指缩放、点击撒星光；支持触屏。
- **快捷键**：`Space` 暂停旋转 · `X` 星云 · `I` 重播 · `R` 重置视角 · `F` 全屏 · `N` 切歌 · `M` 静音 · `H` 收起控制栏。

## 🚀 本地启动

要求 Node.js 18+（推荐 20）。

```bash
# 安装依赖（仅 Vite 作为构建工具）
npm install

# 本地开发（默认 http://localhost:5173）
npm run dev

# 生产构建（产物在 dist/）
npm run build

# 本地预览构建产物
npm run preview
```

## 📁 目录结构

```
christmas-tree/
├── index.html                  # 页面入口（DOM 结构、按钮、弹窗）
├── vite.config.js              # Vite 配置（base 相对路径）
├── package.json
├── .github/workflows/deploy.yml# GitHub Actions 自动构建部署
├── src/
│   └── assets/
│       ├── index.js            # 应用打包产物（Three.js 与业务代码已内联）
│       └── index.css           # 界面样式产物
└── public/
    ├── audio/fireworks/        # 烟花音效（9 个 mp3）
    ├── images/                  # 收款码等图片资源
    └── mediapipe/
        ├── hand_landmarker.task # 手势识别模型
        └── wasm/                # MediaPipe wasm 运行时（SIMD / 非 SIMD）
```

> 说明：`src/assets/index.js` 是构建后的产物包，Three.js 与业务逻辑已内联，运行时无需再安装 three 依赖；如需二次开发业务逻辑，需替换为源码工程。

## 📝 修改文案

- **标题祝福语**：直接编辑 `index.html` 中 `<h1 id="greeting">Merry Christmas</h1>`。
- **开场祝福信笺**：在页面工具栏点击「祝福」按钮，可在弹窗内编辑称呼、正文、落款与烟花文字；默认值在应用包内。
- **底部提示**：编辑 `index.html` 中 `<div id="hint">`。

## 📦 部署到 GitHub Pages

本仓库已部署到 GitHub Pages，线上地址：

```
https://mqjing.github.io/galaxy-christmas-tree/
```

### 自动部署（GitHub Actions）

- 工作流文件：`.github/workflows/deploy.yml`
- 触发条件：推送 `main` 分支，或在 Actions 页面手动 `Run workflow`。
- 执行流程：检出代码 → 安装 Node 20 → `npm ci` → `npm run build` → 上传 `dist/` 产物 → 部署到 Pages。
- 仓库 **Settings → Pages** 的 **Source** 需选择 **GitHub Actions**（当前已配置）。

### 重新部署（本地手动分支方式，备用）

若不想用 Actions，也可把构建产物直接发布到 `gh-pages` 分支：

```bash
npm run build
npx gh-pages -d dist
# 或：把 dist 内容提交到 gh-pages 分支根目录，Settings → Pages 选择该分支
```

> `vite.config.js` 已配置 `base: './'` 相对路径，可直接运行在 Pages 子路径下，无需按仓库名调整。

## ⚠️ 注意事项

- **后端服务**：照片上传、圣诞树分享等功能依赖应用包内内置的演示后端（Supabase）；如需自有后端，需在应用包中替换对应接口地址与密钥。
- **手势功能**：需要摄像头权限，并在 HTTPS 或 localhost 环境下使用；模型与 wasm 优先加载本地 `public/mediapipe/`，缺失时回退到 CDN。
- **字体**：标题手写字体经 jsDelivr 字体源加载，离线时回退到系统手写 / 衬线字体。
- **性能**：MediaPipe wasm 与手势模型体积较大（约 29MB），首次加载需等待；纯观看圣诞树可不开启手势功能。
- **兼容性**：需支持 WebGL2 的最新版 Chrome / Edge / Safari / Firefox，并开启硬件加速。
