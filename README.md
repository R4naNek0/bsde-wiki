# BSDE Wiki（第一版本地试点）

按 `BSDE-Wiki-工作指南.md` 搭建的 Astro 静态知识站。当前录入三篇试点论文（Briand-Hu 2008、Briand-Hu 2006、Hu-Imkeller-Muller 2005），共 12 个结构化结果、2 张参考文献卡、3 条技术路线、2 个应用切口。

## 目录与发布边界

- `../workspace/draft/`：**本地私有**草稿与人工笔记，不进公开仓库。
- `../workspace/publish-list.yml`：允许发布的条目 ID 清单。
- `site/content/`：仅由 `scripts/sync.mjs` 同步的已发布条目（`publish: true` 且列入发布清单）。
- `site/src/data/generated.json`、`site/reports/sync-report.json`：同步生成的公开索引与校验报告，构建前已生成。
- `site/dist/`、`site/node_modules/`、`site/.astro/`：构建产物与缓存，不提交。
- 公开正文按原文用自己的语言整理并附原文链接；PDF、提取文本、调查笔记和草稿留在本地。

## 本地运行

需要 Node.js 22+（本机用 Node 25.8.1 验证）。

```powershell
cd site
npm install
npm run sync      # 从 ../workspace/draft 同步发布条目并生成索引
npm run build     # 生成 31 个静态页面
npm test          # 自动验收（根路径 371 项）
npm run preview   # 本地预览 http://localhost:4321/
```

一键检查：`npm run check`（sync + build + test）。

### 子路径（项目型 GitHub Pages）验证

已支持 `BASE_PATH` 与 `SITE_URL`：

```powershell
$env:BASE_PATH='/bsde-wiki'
npm run build
npm test          # 372 项，含所有内链/资源/搜索 URL 的子路径前缀检查
Remove-Item Env:BASE_PATH
```

导航、静态资源、KaTeX 样式、搜索索引与深层链接均在 `/bsde-wiki/` 前缀下验证通过。

## 部署到 GitHub Pages

- 线上站点：https://r4nanek0.github.io/bsde-wiki/
- 公开仓库：https://github.com/R4naNek0/bsde-wiki
- 当前状态：已通过 GitHub Actions 成功部署（工作流 `Build and deploy to GitHub Pages`）。

`site/` 作为独立仓库根时，推送 `main` 会触发 `.github/workflows/deploy.yml`：Node 22 -> `npm ci` -> `configure-pages` 读取 `base_path`/`origin` -> `npm run build` -> `npm test` -> 上传 `dist` 并部署 Pages。

1. 在 GitHub 创建空仓库（例如 `bsde-wiki`），只将 `site/` 下内容作为仓库根推送；**不要推送 `workspace/`**，其中含私有草稿、PDF 和提取文本。
2. 仓库 Settings -> Pages -> Build and deployment -> Source 选择 **GitHub Actions**（工作流中也启用了 `configure-pages` 的自动 enablement）。
3. 推送 `main` 或手动运行 `workflow_dispatch`。
4. 获授权部署后，在 Pages 实际地址复查导航、公式、筛选与搜索。

若公开仓库以项目型 Pages 发布，工作流会自动把 `BASE_PATH` 设为仓库子路径；若使用自定义域名/用户站点，`configure-pages` 会给出相应 `base_path`。

## 内容录入流程

1. 用 `python ../workspace/tools/ingest_pdf.py`（需要 PyMuPDF）提取 PDF 文本与元数据，生成草稿到 `../workspace/draft/`。
2. 按指南模板填写 frontmatter 与正文，保持 `id` 稳定（重复录入不产生新 ID），人工笔记保留在正文中。
3. 在 `../workspace/publish-list.yml` 中登记要公开的条目，并将草稿 `publish: true`。
4. 运行 `npm run sync`，检查 `reports/sync-report.json`。
5. 运行 `npm run build && npm test`；在页面中抽查数学陈述、页码、验证状态与链接。
6. 发布前确认公开范围与授权。

本地测试草稿 `workspace/draft/results/draft-publish-sentinel.md`（`publish: false`）用于验证：其 ID 与唯一标记不会出现在 `site/content/`、`generated.json`、搜索索引或 `dist/` 中。

## 版本与数学说明

- Astro `7.5.1`；`remark-math` `6.0.0`；`rehype-katex` `7.0.1`；KaTeX `0.19.1`；`yaml` `2.9.1`。
- 公式在构建时由 KaTeX 渲染；每页保留 LaTeX annotation，测试会检查 `class="katex"` 且全站无 `katex-error`。
- 数学陈述以录入版本（BH2008 arXiv math/0703423、BH2006 math/0504002、HIM math/0508448）核对；卡片内的「待核对 / 验证依据 / 页码」保留原文定位。BH2006 Theorem 2 与 7 仅主张存在性，不标为唯一性结果。
- 第一版筛选基于结构化字段与中英文关键词/同义词，不做通用自然语言假设蕴含判断；信息不足时展示「还需核对」面板。

## 验收与检查

- `npm test` 覆盖：31 页与全部详情页存在、22 篇发布内容、发布边界哨兵、数学陈述底线、KaTeX 渲染、731 条内链/资源、移动端 viewport 与 UTF-8、导航、响应式 CSS、结果页筛选控件、搜索索引、DOM 模拟筛选/预设/URL 同步/空状态、sync 幂等与报告。
- 根路径：**371 PASS / 0 FAIL**；`/bsde-wiki` 子路径：**372 PASS / 0 FAIL**。
- 尚未完成：公开仓库首次推送、GitHub Pages 实际部署与线上复查；指南第 8 节「获授权部署后在 Pages 实际地址复查」待授权后进行。
