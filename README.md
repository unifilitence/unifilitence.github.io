# unifilitence.github.io · 被窝观测站

个人独立站点（[https://unifilitence.github.io/](https://unifilitence.github.io/)），基于 Astro 静态生成，推送到 `main` 分支后由 GitHub Actions 自动部署。

## 日常更新方法

- **写新随笔**：在 `src/content/notes/` 下新建一个 `.md` 文件（参考已有文章的顶部 frontmatter 格式）。
- **更新公开项目**：编辑 `src/data/site.ts` 中的 `projects` 列表。
- **添加朋友 / 玩伴**：编辑 `src/data/site.ts` 中的 `friends` 列表。
- **更新相册 / 藏品**：把图片放到 `public/gallery/`，然后在 `src/data/site.ts` 中的 `gallery` 列表登记即可。

## 本地预览

```bash
npm install
npm run dev
```
