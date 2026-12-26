# LOONA 宇宙 — 十二少女与一轮月亮

一个关于 LOONA（本月少女 / 이달의 소녀）的静态网站：从 2016 年的出道企划、十二位成员逐一揭晓，到 LOONAVERSE 世界观、主打 MV 与解约之后各自的去向，沿着一条时间线慢慢展开。

纯静态页面，无需构建、无需安装依赖，解压后即可部署到任何静态托管平台。

## 语言

页面内置五种语言，右上角（及吸顶导航）可随时切换：

- 简体中文
- 繁體中文
- English
- 日本語
- 한국어

## 目录结构

```text
.
├── index.html          # 页面入口（仓库根目录）
├── README.md
├── .nojekyll           # GitHub Pages：跳过 Jekyll 处理，原样发布
├── .gitignore
└── assets/
    ├── css/
    │   └── style.css   # 全部样式
    ├── js/
    │   ├── boot.js     # 语言初始化（防闪烁）
    │   ├── names.js    # 成员姓名对照
    │   ├── i18n.js     # 五语翻译字典
    │   └── app.js      # 交互逻辑
    └── images/         # 全部图片（WebP，含响应式尺寸）
        ├── hero.webp   # 首屏主图（另有 hero-1024.webp）
        ├── after/      # 解约之后
        ├── concept/    # 概念照与海报
        ├── cover/      # Solo / 专辑封面
        ├── member/     # 成员图
        ├── mv/         # MV 画面
        ├── predebut/   # 出道前宣传
        ├── reunion/    # 相聚时刻
        ├── timeline/   # 时间线配图
        └── unit/       # 小分队图片
```

所有资源均以相对路径引用（`assets/...`），因此无论部署在域名根目录还是子路径（如 `username.github.io/仓库名/`）都能正常加载。

## 本地预览

直接双击 `index.html` 即可在浏览器打开。也可以起一个本地服务器（推荐，与线上环境一致）：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 部署

### GitHub Pages（推荐）

1. 在 GitHub 新建一个仓库（例如 `loona-space`）。
2. 把本压缩包**解压后的全部内容**上传到仓库根目录——`index.html` 必须位于根目录，不要再套一层文件夹。
   - 网页上传：仓库页面 → **Add file → Upload files**，把解压出的文件和 `assets` 文件夹一起拖进去，提交。
   - 或用 Git：
     ```bash
     git init
     git add .
     git commit -m "LOONA Space"
     git branch -M main
     git remote add origin https://github.com/<你的用户名>/<仓库名>.git
     git push -u origin main
     ```
   - 注意：`.nojekyll` 与 `.gitignore` 是隐藏文件，网页拖拽时可能漏掉。若漏了 `.nojekyll`，在仓库里用 **Add file → Create new file** 新建一个名为 `.nojekyll` 的空文件即可。
3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)`，保存。
4. 等待一两分钟，站点地址为 `https://<你的用户名>.github.io/<仓库名>/`。

之后每次更新：改完文件提交到 `main` 分支，GitHub Pages 会自动重新发布。

### Netlify

- 最快：打开 Netlify 的 **Sites → Add new site → Deploy manually**，把解压后的文件夹整体拖进去。
- 或连接 GitHub 仓库：**Add new site → Import an existing project**，构建命令（Build command）留空，发布目录（Publish directory）填 `.`。

### Cloudflare Pages

- 打开 **Workers & Pages → Create → Pages → Upload assets**，把解压后的文件夹整体上传；或连接 GitHub 仓库。
- 若连接仓库：框架预设选 **None**，构建命令留空，构建输出目录填 `/`。

## 说明

- 本站为粉丝自制页面，与 LOONA 及其所属公司无官方关联。
- 页面中的图片版权归原权利方所有，仅作非商业的粉丝交流用途。
