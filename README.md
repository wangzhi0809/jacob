# 个人技能与作品集主页（GitHub Pages 版）

零依赖、纯 HTML/CSS/JS 的静态个人主页模板，可直接免费托管在 GitHub Pages，无需购买服务器或域名。

## 目录结构

```text
personal-site/
├── index.html   # 页面结构
├── styles.css   # 响应式样式（支持深色/浅色主题）
├── data.js      # 个人信息、技能、项目、经历配置（日常只改这里）
├── app.js       # 数据渲染、标签筛选、主题切换、邮箱复制
├── .nojekyll    # 禁用 Jekyll 解析，直接按静态站点发布
└── DEPLOY.md    # GitHub Pages 免费上线步骤
```

## 快速自定义

1. 打开 `data.js`，把 `profile`、`skills`、`projects`、`journey`、`socials` 替换为你自己的信息。
2. 本地预览：直接在终端运行 `python3 -m http.server 8000`，浏览器打开 `http://localhost:8000` 查看效果。
3. 按照 [DEPLOY.md](./DEPLOY.md) 推送到 GitHub 即可免费上线。
