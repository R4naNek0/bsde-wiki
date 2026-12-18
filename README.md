# BSDE Wiki

按 `BSDE-Wiki-工作指南.md` 搭建的 Astro 静态知识站。当前公开 **128 条**内容：11 篇论文、91 条结构化结果、11 张参考文献卡、8 条技术路线、7 个应用切口；构建生成 **137 个静态页面**。

## 按结论对象检索

结果必填 `result_scope`，选填 `bsde_role`。主题可以交叉，每条结果独立填写，不继承论文主题。对象、角色和主题的词表见 `src/lib/taxonomy.mjs`。BSVIE 单列。论文可以有多个领域标签。

- `/results/?scope=bsde_theory&goal=uniqueness&topic=quadratic-bsde` 可组合领域、目标和主题。旧的方程条件链接自动选择 BSDE。切换到其他对象时清空方程条件。
- `/search/?q=optimal%20portfolio&kind=result` 支持中英文别名、作者、ID、定位、关系、假设和陈述。静态索引位于站点根目录下的 `search-index.json`，详情链接已包含部署前缀。
- 引用时给出结果 ID、论文版本和原文编号，区分已支持、未记录及冲突条件。未核对和仅转述的结果请回查原文。
- 首页由 `src/data/home.json` 列明入选 ID、所属区块和理由。人工选择可比较的适定性结果，构建校验归属与重复项。只有 BSDE 理论进入方程表，金融示例单列。

## 目录与发布边界

- `../workspace/draft/`：**本地私有**草稿与人工笔记，不进公开仓库。
- `../workspace/publish-list.yml`：允许发布的条目 ID 清单；只有同时 `publish: true` 且列在清单中的条目才会同步。
- `site/content/`：仅由 `scripts/sync.mjs` 同步的已发布条目（已做公开副本清洗）。
- `site/src/data/generated.json`、`site/reports/sync-report.json`：同步生成的公开索引与校验报告，构建前已生成；公开报告不记录未发布草稿的编号、路径或警告文件路径。
- `site/dist/`、`site/node_modules/`、`site/.astro/`：构建产物与缓存，不提交。
- 公开正文按原文用自己的语言整理并附原文链接；PDF、提取文本、调查笔记和草稿留在本地。
- 发布边界哨兵 `workspace/draft/results/draft-publish-sentinel.md`（`publish: false`）永远不进入 `site/content/`、索引或 `dist/`。

## 页码与核对状态

- 公开站**不再使用页码定位**：结果的 `location` 以定理、命题、引理、公式或节号为准，`source_url` 不带 `#page=` 锚点。
- 草稿可标记 `redact_pages: true`。`scripts/sync.mjs` 在生成公开副本时会调用 `scripts/public-content.mjs`：
  - 移除 `第 N 页`、`原文第 N 页`、`PDF p. N`、`#page=...` 等页码信息；
  - 移除“无 PDF 页码 / 待核页码”等过程附注，以及 `workspace/sources/...` 本地路径与内部源文件名；
  - 保留定理/命题/公式编号等可复核定位。
- 清洗只作用于公开发布副本；`workspace/draft/` 中仍保留原始私有笔记。
- `verification: verified_original` 表示已对照论文原文或作者源稿核对陈述与证明步骤；`cited_only` 表示仅由引用论文转述，尚未核对原文献。

## 本地运行

需要 Node.js 22+（本机用 Node 25.8.1 验证）。

```powershell
cd site
npm install
npm run sync      # 从 ../workspace/draft 同步已发布条目并生成索引
npm run build     # 生成 137 个静态页面
npm test          # 自动验收
npm run preview   # 本地预览 http://localhost:4321/
```

一键检查：`npm run check`（sync + build + test）。

### 子路径（项目型 GitHub Pages）验证

已支持 `BASE_PATH` 与 `SITE_URL`：

```powershell
$env:BASE_PATH='/bsde-wiki'
npm run build
npm test          # 含所有内链/资源/搜索 URL 的子路径前缀检查
Remove-Item Env:BASE_PATH
```

导航、静态资源、KaTeX 样式、搜索索引与深层链接均在 `/bsde-wiki/` 前缀下验证通过。

## 部署到 GitHub Pages

- 线上站点：https://r4nanek0.github.io/bsde-wiki/
- 公开仓库：https://github.com/R4naNek0/bsde-wiki
- 部署方式：推送 `site/` 仓库的 `main` 分支触发 GitHub Actions 工作流 `Build and deploy to GitHub Pages`。

工作流流程：Node 22 -> `npm ci` -> `configure-pages` 读取 `base_path`/`origin` -> `npm run build` -> `npm test` -> 上传 `dist` 并部署 Pages。

1. 只将 `site/` 下内容作为仓库根推送；**不要推送 `workspace/`**，其中含私有草稿、PDF 和提取文本。
2. 仓库 Settings -> Pages -> Build and deployment -> Source 选择 **GitHub Actions**（工作流中也启用了 `configure-pages` 的自动 enablement）。
3. 推送 `main` 或手动运行 `workflow_dispatch`。
4. 获授权部署后，在 Pages 实际地址复查导航、公式、筛选与搜索。

## 内容录入流程

1. 用 `python ../workspace/tools/ingest_pdf.py`（需要 PyMuPDF）提取 PDF 文本与元数据，生成草稿到 `../workspace/draft/`。
2. 按指南模板填写 frontmatter 与正文，保持 `id` 稳定（重复录入不产生新 ID），人工笔记保留在正文中。
3. 在 `../workspace/publish-list.yml` 中登记要公开的条目，并将草稿 `publish: true`；公开时不需要页码定位的条目加 `redact_pages: true`。
4. 运行 `npm run sync`，检查 `reports/sync-report.json` 与 `site/content/` 公开副本。
5. 运行 `npm run build && npm test`；在页面中抽查数学陈述、定理编号、验证状态与链接。
6. 发布前确认公开范围与授权。

## 版本与数学说明

- Astro `7.5.1`；`remark-math` `6.0.0`；`rehype-katex` `7.0.1`；KaTeX `0.19.1`；`yaml` `2.9.1`。
- 公式在构建时由 KaTeX 渲染；每页保留 LaTeX annotation，测试会检查 `class="katex"` 且全站无 `katex-error`。
- 站内展示字段与搜索纯文本摘要都经过数学渲染或 TeX 清理；Markdown 表格中的行内公式使用 `\vert` / `\Vert` 避免与列分隔符冲突。
- 第一版筛选基于结构化字段与中英文关键词/同义词，不做通用自然语言假设蕴含判断；信息不足时展示「还需核对」面板。

## 验收与检查

- `npm test` 覆盖：137 页与全部详情页存在、128 条发布内容、发布边界哨兵、数学陈述底线、KaTeX 渲染、全站内链/资源、移动端 viewport 与 UTF-8、导航、响应式 CSS、结果页筛选控件、搜索索引、DOM 模拟筛选/预设/URL 同步/空状态、sync 幂等与报告、公开副本/索引无页码与内部路径。
- 两种路径均须在对应构建后运行测试，检查实际通过数与失败项。
- 当前状态：已通过 GitHub Actions 成功部署；线上地址 https://r4nanek0.github.io/bsde-wiki/ 。
