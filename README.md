# Chenglin Wu 的个人主页

参考学术个人主页的结构制作的静态网站，可直接通过 GitHub Pages 发布，无需安装依赖或构建。

## 本地预览

在本目录运行：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000/`。

## 发布到 GitHub Pages

1. 在 GitHub 创建**空的公开仓库**，名称必须为 `chenglin-wu.github.io`。创建时不要勾选初始化 README、`.gitignore` 或许可证；这些文件已在本地准备好。
2. 本地已配置 `origin` 为 `https://github.com/chenglin-wu/chenglin-wu.github.io.git`。登录 GitHub 后，在本目录运行 `git push -u origin main`。
3. 打开仓库 **Settings → Pages**，将 **Build and deployment → Source** 设为 **Deploy from a branch**，分支选择 `main`，目录选择 `/ (root)`，保存。
4. GitHub Pages 完成部署后，访问 `https://chenglin-wu.github.io/`。

## 更新内容

- `index.html`：中文内容、链接、头像和页面结构。
- `script.js`：英文翻译和语言切换。
- `styles.css`：页面样式及手机适配。

页面展示了厦门大学博士生身份、Audio Agent / 音频推理 / 空间大语言模型方向、StrixAE 项目与公开邮箱。论文信息参照 [arXiv:2609.03414](https://arxiv.org/abs/2609.03414)。
