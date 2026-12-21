# 电波寻踪：三件物证

一个电子信息学生的专业寻根。

这是一个用于《西南联大与现代中国》课程 5 分钟分享的纯静态单页网站：不做联大历史百科，而是用“一本教材、一只行李箱、一个系”三件物证，完成一次从真空管到课表的寻找。核心表达是：

> 我心中的西南联大，首先是我所在院系和专业的来路。

## 特点

- 纯静态：HTML + CSS + JavaScript，无框架、无构建工具、无后端、无数据库。
- 零外部依赖：不使用 CDN、外部字体、外部图片、外部 JS 库，也不包含音频或视频。
- 三节点交互：点击展开，再次点击收起；一次只展开一个；当前节点高亮，其余变灰。
- 键盘可用：`←` / `→` 循环切换节点，`Home` / `End` 跳转首尾，`Esc` 收起；`Tab` 可聚焦节点与按钮。
- 响应式：桌面端三节点横向排布，手机端纵向排布。
- 相对路径：可直接双击 `index.html` 离线打开，也可部署在 GitHub Pages 仓库子路径下。
- 占位透明：物证一和物证三使用本地生成的占位 JPG，图内明确写有“待替换”；物证二已使用上传的博物馆行李箱近景照片，不伪造实物照片。

## 文件结构

```text
dianbo-xunzong/
├─ index.html
├─ style.css
├─ script.js
├─ data.js
├─ README.md
└─ assets/
   ├─ favicon.svg
   ├─ evidence-1-textbook.jpg      # 当前为占位图
   ├─ evidence-2-suitcase.jpg      # 已使用上传的行李箱近景照片
   └─ evidence-3-department.jpg    # 当前为双格占位图
```

## 本地打开

直接双击 `index.html`，用现代浏览器（Chrome、Edge、Firefox、Safari）打开即可。

不需要安装依赖、不需要构建、不需要联网。三张物证图和所有脚本都使用相对路径，`file://` 下也能正常读取。

如需用本地服务器预览，可在本目录执行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。这一步可选。

## 交互说明

- 点击首屏“开始寻找”：平滑滚动到物证一。
- 点击任意物证节点：在三个节点下方展开对应图文卡。
- 再次点击当前节点：收起图文卡，恢复三个节点。
- 点击其他节点：直接切换，仍只展开一个。
- 键盘：节点获得焦点后，按 `←` / `→` 循环切换，按 `Home` / `End` 跳到首尾，按 `Esc` 收起。
- 键盘切换节点时会同步展开对应图文卡；`Tab` 按正常顺序聚焦页面控件。

## 图片替换清单

物证一和物证三目前是本地占位图；物证二已使用上传的博物馆行李箱近景照片。其余图片到位后，用同名文件覆盖 `assets/` 下的 JPG 即可，不需要修改路径。

| 文件名 | 当前状态 | 内容与说明 |
|---|---|---|
| `assets/evidence-1-textbook.jpg` | 占位图，待替换 | 周荫阿《无线电实验》目录页或书影截图。来源：周荫阿《无线电实验》，商务印书馆，1936 年“大学丛书”；维基共享资源有 PDF。 |
| `assets/evidence-2-suitcase.jpg` | 已使用上传的行李箱近景照片（1033 × 674，约 3:2） | 云南师范大学西南联大博物馆藏周荫阿行李箱。请确认照片来源与使用许可。 |
| `assets/evidence-3-department.jpg` | 占位图，待替换 | 物理与电子信息学院楼照片 + 学院官网“前身是西南联合大学师范学院理化系”截图的合成图；当前占位图为上下两格，正式图建议合成一张，保持“一节点一张主图”。 |

替换时建议：

1. 使用横向 JPG，比例尽量保持 **16:11**（占位图为 1600 × 1100），宽度建议不低于 1600px；其他比例也能显示，但展开卡中会留出底色。物证二当前照片约为 3:2，展开卡内会等比完整显示。
2. 保持文件名不变，不要改动 `data.js` 中的 `image` 路径。
3. 替换后，把 `data.js` 中对应条目的 `imageAlt` 从“占位图：待替换为……”改成实际图片说明，例如：

```js
imageAlt: "周荫阿《无线电实验》目录页"
```

4. 如果图片来自博物馆、学院官网或维基共享资源，请确认使用许可并在分享时保留来源说明。

节点三当前按“一张合成图”处理。如果你更希望学院楼照片和官网截图作为两张独立图片分别替换，需要同时在 `data.js` 和 `script.js` 中增加第二张图片字段，当前版本未包含该结构。

## 二维码替换

页面目前使用 CSS 占位区，并显示“部署后替换为网站二维码”，没有生成假二维码。

GitHub Pages 上线后：

1. 用任意离线或可信工具为最终网址生成二维码（不要使用来路不明的在线生成服务）。
2. 将二维码图片保存为 `assets/site-qr.png`。
3. 把 `index.html` 中下面这段：

```html
<div class="qr-placeholder" id="qr-placeholder">
  <span class="qr-placeholder__label">二维码占位区</span>
  <span class="qr-placeholder__text">部署后替换为<br>网站二维码</span>
</div>
```

替换为：

```html
<img class="qr-image" src="assets/site-qr.png" alt="扫码查看《电波寻踪：三件物证》" width="196" height="196">
```

`figcaption` 中的“课后可扫码看图文与来源”可以保留。`.qr-image` 样式已写在 `style.css` 中。

## 文案修改

三个节点的标签、标题、寻找笔记、说明、来源和图片路径都只保存在 `data.js`：

```js
window.EVIDENCE_DATA = [
  {
    id: "textbook",
    label: "物证一",
    title: "一本教材",
    image: "assets/evidence-1-textbook.jpg",
    imageAlt: "占位图：待替换为《无线电实验》目录页或书影截图",
    note: "联大电讯教育，是从一本讲真空管的书开始的。",
    desc: "1939年，周荫阿在西南联大电讯专修科教授真空管学和无线电学。我们专业的第一批“课本”，讲的是真空管本身。",
    source: "周荫阿《无线电实验》，商务印书馆，1936年“大学丛书”；维基共享资源有PDF。"
  }
];
```

首屏、终点区、页脚的固定文案在 `index.html` 中。

## 部署到 GitHub Pages

以下步骤使用公开仓库和 `main` 分支，部署目录为仓库根目录。

### 1. 在 GitHub 创建空仓库

在 GitHub 网页端新建公开仓库：

- Repository name：`dianbo-xunzong`
- 不要勾选 “Add a README file”

### 2. 推送本地文件

在 `dianbo-xunzong` 目录内执行：

```bash
git init -b main
git add .
git commit -m "Initial site: 电波寻踪：三件物证"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/dianbo-xunzong.git
git push -u origin main
```

把 `YOUR_GITHUB_USERNAME` 替换成你的 GitHub 用户名。

如果本机还没有配置 Git 作者信息，先执行：

```bash
git config user.name "你的名字"
git config user.email "你的 GitHub 邮箱"
```

如果你还没有创建远端仓库，且已登录 GitHub CLI，可以用下面这条命令代替第 1、2 步：

```bash
gh repo create dianbo-xunzong --public --source=. --remote=origin --push
```

### 3. 开启 GitHub Pages

进入仓库网页：

1. 打开 **Settings** → **Pages**。
2. 在 **Build and deployment** 下，**Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待 Actions 完成首次部署（通常 1–3 分钟）。

最终网址形如：

```text
https://YOUR_GITHUB_USERNAME.github.io/dianbo-xunzong/
```

页面内全部使用相对路径，因此可以在 `/dianbo-xunzong/` 子路径下正常加载 CSS、JS 和三张图片。

### 4. 替换正式图片与二维码

按上面的“图片替换清单”和“二维码替换”更新文件后，提交并推送：

```bash
git add .
git commit -m "Replace placeholder images and add site QR code"
git push
```

GitHub Pages 会自动重新发布。

## 部署前自查

- [ ] 本地双击 `index.html` 能正常显示首屏、节点和终点区。
- [ ] 三个节点均可点击展开，再次点击收起，切换时只有一个展开。
- [ ] 手机宽度下节点纵向排列，页面没有横向滚动条。
- [ ] 键盘 `←` / `→`、`Home` / `End`、`Esc` 工作正常。
- [ ] 浏览器控制台无报错，网络面板没有外部站点请求。
- [ ] GitHub Pages 上线后，`https://YOUR_GITHUB_USERNAME.github.io/dianbo-xunzong/` 下样式和图片均正常。
- [ ] 其余正式物证图已替换，`data.js` 中 `imageAlt` 已更新。
- [ ] 二维码占位区已替换，或确认暂时保留占位文字。
