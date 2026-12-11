# 学术个人主页 · V2 精细优化版

基于 xtt-121/xtt-121.github.io 原有占位模板的 HTML 结构、CSS 主题变量和原生 JS 功能重构。保持原蓝白及深色配色，保持 1120px 页面容器，不引入外部框架或在线字体依赖。所有学术信息仍为占位符，不代表真实经历。GitHub 链接指向现有公开账号。

## 本地预览与上线

- 解压 ZIP；直接双击 `index.html` 可离线预览（主题存储可能因浏览器对 file:// 的限制不可用，页面仍可正常浏览）。更推荐在解压目录运行 `python -m http.server 8000`，访问 `http://localhost:8000`。
- 在现有 GitHub 仓库备份当前版本。进入 `Code → Add file → Upload files`，将解压后的 `index.html`、`README.md`、`assets/`、`.nojekyll` 上传到仓库根目录，覆盖同名文件；不要把压缩包或外层文件夹直接上传。若上传页面忽略隐藏文件，可在仓库根目录创建名为 `.nojekyll` 的空文件（可选）。
- 在 Settings → Pages 保留现有 Deploy from a branch / main / (root) 设置；提交后在 Actions 检查部署是否成功，再访问 https://xtt-121.github.io/ 。
- 如果仍看到旧版，尝试强制刷新，并检查部署对应的提交。

## 文件结构

```
index.html
README.md
.nojekyll
assets/
  css/styles.css
  js/theme-init.js
  js/main.js
  images/favicon.svg
  images/profile-placeholder.svg
  cv.pdf
```

## 如何填入真实内容

1. 在 `index.html` 搜索 `[姓名]`、`[English Name]`、学校、院系、导师、城市、研究方向等占位符。同步修改 `<title>`、description、Open Graph 标题与描述。真实资料确认后，可增加 Person 类型 JSON-LD（使用真实 name、affiliation、url 等），本占位版本不发布虚假结构化身份。
2. 替换头像：将照片保存到 `assets/images/profile.jpg`，修改首页 img 的 `src`、`alt`，保留 4:5 照片区域；可适当修改 object-position。favicon 是中性 N 字标，按需替换。
3. 替换 `assets/cv.pdf`，同步删除首页按钮中的“（占位版）”。该 PDF 为新生成的无个人信息的示例，不是原始 CV。
4. 邮箱、Scholar、ORCID、LinkedIn 等链接默认隐藏。填写真实 href 后删除 `hidden` 属性，邮箱使用 `mailto:实际邮箱`；同时更新页尾学术邮箱文字。已有 GitHub 链接可按需保留。所有示例链接请检查与实际成果对应关系。
5. 近期动态：在 `#news` 中复制 `.news-item`，按日期倒序排列，默认保留最近 3–5 条；旧条目移至 `details.news-history`。没有动态时可删除相应条目/栏目。
6. 研究方向：修改 `.interest-card` 中的内容及链接，调整首页研究兴趣标签。项目和论文之间的锚点关联目前只是示例映射，请按真实成果调整。
7. 代表性研究：复制 `.selected-card`，推荐 1–3 项；有真实科研图时使用 HTML 注释中的 `research-figure` 示例，填入图片路径、替代文本和图注。没有代表作可以整块移除，直接保留完整成果列表或将项目提前。
8. 论文列表：复制 `.publication-item`，设置唯一 id、`data-category`（journal / conference / preprint），按年份倒序排序，填入真实书目信息。填入链接后删除 `hidden`。若新增类别，需同步新增 `data-filter` 按钮。已有论文详情锚点会在必要时自动恢复全部分类。
9. 研究项目：复制 `.project-card`，填入问题、方法、本人贡献及真实关联成果；不需要装饰封面。
10. 教育、科研经历、荣誉与学术服务：按真实时间填写，若没有相关经历可删除整个 section；如删除有导航入口的栏目，同时删除对应导航链接。可选择添加获准使用的学校 Logo，但不要用未授权标志。
11. 页脚的“占位展示版 · 模板更新”是为了避免误读示例。正式上线时移除占位字样，将 `<time datetime="...">` 改为实际最后更新日期。
12. 本版保留中文主体并用英文小标题建立一致结构；不包含未翻译内容的伪语言切换。未来如需英文，可单独维护 `en/index.html` 与对应语言导航。

## 实现说明

- 深浅色主题沿用原变量，遵循系统偏好，用户手动选择后记忆；存储被禁用时仍可切换。
- 论文筛选、历史动态与研究详情折叠、响应式菜单、导航高亮、返回顶部、CV 下载均为无框架实现。
- 维护说明集中在此文件或 HTML 注释，不将编辑指令放入正文。所有未填的外部链接默认隐藏。
- 原仓库通过公开网页读取；运行环境无法直接 git clone，因此占位头像、favicon 和 CV 重新生成，页面文件依照原结构重建，而非逐字节保留原文件。无真实学术信息被添加。
