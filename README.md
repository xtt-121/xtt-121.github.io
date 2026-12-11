# 学术个人主页 · 部署验证版（全占位符）

本目录用于**验证 GitHub Pages 发布流程是否打通**，页面内所有内容均为占位符，不含任何真实个人信息。

## 目录结构

```text
学术主页_占位验证版/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── cv.pdf                      # 简历占位文件
    └── images/
        ├── favicon.svg            # 中性字母标识
        └── profile-placeholder.svg
```

## 发布步骤（GitHub Pages）

1. 登录 <https://github.com/>。
2. 新建 **Public** 仓库，仓库名必须是 `你的GitHub用户名.github.io`。
3. 把本目录下的 `index.html`、`README.md`、`assets/` 全部上传到**仓库根目录**（`index.html` 必须在根目录，不能多套一层文件夹）。
   - 网页上传：仓库页面 → Add file → Upload files → 拖入这些文件和 `assets` 文件夹 → Commit。
   - 或用 git：
     ```bash
     cd 学术主页_占位验证版
     git init
     git branch -M main
     git add .
     git commit -m "init: placeholder version"
     git remote add origin https://github.com/你的用户名/你的用户名.github.io.git
     git push -u origin main
     ```
4. 仓库 **Settings → Pages** → Build and deployment：Source 选 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。
5. 等待 1–3 分钟，访问 `https://你的用户名.github.io/`。

## 验证通过后

确认网址能正常打开、样式与图片加载正常后，再把占位符替换为真实内容（`[姓名]`、`[学校]`、`[院系]`、`[导师姓名]`、`EMAIL_TO_FILL`、`GITHUB_USERNAME_TO_FILL` 等），替换完成后重新提交到 `main` 分支，站点会自动更新。
