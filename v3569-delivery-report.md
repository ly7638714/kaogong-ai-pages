# v3.5.69 交付报告 —— 工程交付门禁收口与高置信真题内容增量

交付日期：2026-12-30

## 一、本轮结果

本轮同时处理高级工程评估指出的发布阻断项与真题内容质量缺口。工程侧把实际维护链收口到 `01_源码` 和 `09_OfflinePaidApp/android-host`，恢复可信 Git 基线、声明退役镜像并让校验 fail-closed、清零 ESLint；内容侧合入 WorkBuddy 与 DeepSeek Harness 两条核验线的 51 个高置信规范题，新增公开参考答案事实与 LY AI 独立改写解析，不复制机构解析正文。

## 二、工程基线、门禁与可维护性

- Git 本地 `main` 从旧提交 `4a61db7` 对齐到已发布规范源码 `6995b8c5d52c410344642dc6868301df8738b5c1`；旧历史保留在 `backup/pre-trim-main-4a61db7`，已发布基线建立 `v3.5.68-source` 标签。
- 06/08/09 旧前端镜像退役；`scripts/mirror-whitelist.json` 用 `_retired: true`、`targets: []` 和 `archivedTargets` 表达现状。镜像脚本识别退役态，声明退役却仍配置 target 时直接失败，不能静默放行。
- `verify-release.ps1` 与 `preflight-release.ps1` 只校验根包、`01_源码`、其 `dist` 及 `09` Android 原生宿主。正式网页与 APK 复用同一份 `01_源码/dist`，不再比较已归档前端。
- ESLint 入口收敛为 `eslint src --ignore-pattern "src/vendor/**" --max-warnings=0`，达到 **0 error / 0 warning**。清理未使用代码时保留真实行为：恢复 `App.vue` 的变量安全访问，`ChatMsgs` 对旧上下文缺少新题号助手时回退到本地题组序号。
- 学习任务补全三个边界：3 字出题任务可识别；“修改理解”可编辑题量、组数、每组题数、来源、先答后讲；断点续出追加剩余题并使用偏移题号，不覆盖前序题卡。
- 迁移已完成的内联搜索与空转发相关测试，使其断言当前 `GlobalSearch → searchGlobalWorkspace` 链与 `openModeDesk` 实际实现；没有为旧字符串重新引入死代码。

## 三、真题内容质量

### 1. 双线候选与准入

- WorkBuddy 线：成公教育公开答案页 40 个候选，最终 26 个纯文本题通过独立推导进入正式库；14 个依赖缺失图表/图形者留待人工复核。
- DeepSeek Harness 线：华图在线公开题库搜索页 33 个候选，25 个通过严格对齐与独立推导进入正式库；8 个中置信候选留待人工复核。
- 合计 **51 个规范题、102 个卷面题位**。每个候选项均核对题干与四个选项，已入库项外部来源答案与独立推导一致，无冲突。
- 未入库 22 个候选中，缺图表者没有编造图中数值或推导；所有候选只保存在 `output/` 审计目录，不进入发布物。

### 2. 来源与展示边界

- 外部来源 `cgzj` / `ht` 仅保存答案字母、公开 URL、采集时间、匹配依据与版权边界；解析正文为空，`verification=reference_only`、`official=false`。
- 每个入库规范题另附本项目独立改写解析：`code=ly_ai`、`verification=ai_reference`，正文明确标注“独立参考解析 · 非官方”“未复制机构解析正文”。
- 展示层 `displayAnswerSources` 对同一答案优先选择完整可读的独立改写；外部缺解析来源保留在审计来源列表中用于追溯，不冒充完整解析。
- `canonical-bank.json` 导入前 SHA-256：`86cb887ee28784d667b7da2a06dd1d2084f19c423c1ad0e64a84f504f8ced179`。
- 导入后 SHA-256：`f6ff9d04d6f3bd38fd82ed82c4d56004b24dbe1ada9af4a5c26f0d599fd3c1ad`。
- 回滚备份：`output/institution_sources_v3569/rollback/canonical-bank.before-v3569.json`。

### 3. 重新汇总后的精确口径

- 规范题 **10,874**；卷面题位 **13,080**。
- `answerCoverage`：`verified=0`、`reference_only=3670`、`ai_reference=994`、`disputed=383`、`missing=8033`。本轮参考口径增加 102 个题位、缺失减少 102 个题位，均为非官方参考口径。
- 题位解析状态：`provided_by_source=3247`、`ai_reference=1479`、`partial_missing_formula=6`、`partial_missing_figure=49`、`missing=8299`。
- 仍有大量题位缺答案或缺解析；本轮没有把 `verified`、全库覆盖率或机构正文授权写成已完成。

## 四、验证

- 新增 `institutionReferenceImportV3569.test.js`：验证 51 个规范题、外部来源仅答案事实、独立改写可读且非官方、展示层选择、缺解析来源归一化、答案无冲突。
- 重建 `index.json` 与 `disputes.json`，并更新旧题库快照计数及来源白名单；保持精确断言，没有放宽测试。
- ESLint：PASS，0 error / 0 warning。
- 全量可信回归：**693/693 个测试文件全部执行，6,963 个用例，6,959 通过 / 0 失败 / 4 跳过，无 EPERM，计数守卫全绿**。
- 首轮回归暴露 12 个失败：5 个来自 `ChatMsgs` 旧上下文缺少题号助手，已用向后兼容回退修复；其余为已迁出/已删除代码的旧静态断言和两条来源白名单未包含新增 `cgzj`/`ly_ai` 标识。定向 122 项通过后完整重跑全绿。

## 五、正式发布与真机

- 网页入口 bundle：`assets/index-BjB-ab6G.js`；PWA precache 14 项、1,668.99 KiB；canonical bank 切为 8 片、最大 6.00 MiB。
- `release-official.ps1 -SkipPages` 完成网页构建、`02_发布物`/`docs` 同步、发布包 zip、原生宿主同步、APK 构建与 `verify-release.ps1 -OfficialOnly` 校验。
- APK：`02_发布物/安装包/行测AI小助手-v3.5.69.apk`，**168,233,610 字节（160.44 MiB）**。
- SHA-256：`9E757767E5BBEA2EEB814367FF96B03B570A05766CD48B2A6FFAB3BBAF0D0076`。
- MuMu 实例 0：`adb install -r -d` 覆盖安装成功；实际 `versionName=3.5.69-nh`、`versionCode=405069`；冷启动 604ms；`MainActivity` 位于前台、进程 PID 2050、logcat 无 `FATAL EXCEPTION`；截图确认看板正常渲染。
- 微信：同一份已校验 APK 发送到“文件传输助手”；气泡由 `上传中 0% → 12% → 19% → 49% → 61% → 79%` 推进到完成态 `文件 行测AI小助手-v3.5.69.apk 160.4M 微信电脑版`，无“上传中”、百分比或失败标识。

## 六、仍待推进

- 本轮只合入 51 个高置信规范题；22 个候选中依赖缺失图表/图形或置信不足者需补图或人工复核，不能自动升级为已核验。
- 全库仍有 8,033 个题位缺答案、8,299 个题位缺完整解析（同一题位可同时缺两项）；后续继续通过公开可核验来源与独立推导扩充，禁止复制未授权长篇机构解析。
- `official/verified` 仍为 0；任何“官方答案”“官方解析”或完整覆盖的对外表述都不成立。
