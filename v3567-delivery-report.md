# v3.5.67 交付报告 —— APP 自动备份、启动水合与切页卡顿治理

交付日期：2026-12-30

## 一、结论

APP 卡顿的主要同步类根因已经定位并修复：原生自动备份在启动时立即把 48.3 MB `xc_papers` 等 durable 数据序列化为 **56.85 MB**，MuMu 实测形成 **950ms** 主线程长任务。用户当前设备的云端自动同步并未开启，因此“云端同步”不是本次首要原因；真正的数据相关阻塞来自本机自动备份。

v3.5.67 把自动备份改成轻量学习记录镜像，并把 MediaStore 写入移到原生后台线程。最终 MuMu 实测：

- 自动备份文件：**56.85 MB → 4.56 MB**
- 自动备份造成的最长主线程任务：**950ms → 80ms**
- 冷启动 `am start -W TotalTime`：v3.5.66 **642ms** → v3.5.67 **490ms**
- 首次切刷题长任务：约 **539ms → 455ms**
- 首次切对话长任务：约 **598ms → 468ms**

前三项已经闭环；后两项仍有约 0.45 秒首次模块 setup/渲染成本，属于前端分包初始化，不再是数据同步或磁盘写入造成。

## 二、根因证据

MuMu 真机 WebView 数据：

- localStorage 紧凑学习数据：约 5.17 MB
- IndexedDB durable `xc_papers`：**48.26 MB**
- IndexedDB durable `xc_chat_sessions`：约 2.71 MB
- 旧自动备份调用 `collectCompactText()` 时把 durable 全字段覆盖进备份，形成 **56,850,457 字节**文件

在 v3.5.66/v3.5.67 中间候选上重载并监听 long task：

- 启动后约 12 秒执行自动备份：出现 **950ms** 长任务
- 改成仅跳过 durable 大字段后：文件约 7.66 MB，仍有 **271–398ms**
- 最终版本改为学习记录紧凑镜像 + `xc_papers/xc_cost` 跳过 + 原生异步桥：约 30 秒备份点最长任务 **80ms**

## 三、最终实现

### 1. 自动备份调度

- 启动后不再立即序列化；30 秒后等待 `requestIdleCallback` 空闲时执行首份备份。
- 之后每约 5 分钟做轻量指纹检查，有变化才写。
- 页面不可见、正在写入时跳过/互斥，避免重叠。

### 2. 备份内容分层

- 原位自动备份：只保存学习数据紧凑镜像，跳过可重建的 `xc_papers` 卷面历史与 `xc_cost` 费用日志。
- 本机权威数据：`xc_papers` 等 durable 内容仍完整保存在 IndexedDB，不删除、不裁剪。
- 手动“立即原生备份”：保留本地紧凑镜像中的卷面记录。
- “导出全部数据”、分享备份、WebDAV/GitHub/Gitee/一键云同步：继续使用完整 durable 数据口径，不丢图片卷面。

### 3. 原生异步写入桥

- `XcBridge.kt` 新增 `saveBackupTextAsync(reqId, name, text)`。
- MediaStore 查询、写入、staging → previous → final 原子轮换在单线程后台执行器 `xc-backup-writer`。
- 完成后通过 `window.__xcBackupDone(reqId, result)` 回调网页。
- 旧宿主没有异步接口时继续兼容同步 `saveBackupText`。

### 4. 切页主线程减负

- 云端自动同步由启动后 2.2 秒延后到 8 秒，并等待空闲；页面不可见、AI 正在生成、省流量/2G 时跳过。
- 自动合并没有产生变化时，不再把整包集合写回 Vue store 并广播整页刷新事件。
- APP 主分包只在真正空闲时逐个预热。
- 会话复盘读取使用 `toRaw`，避免反复遍历 Vue 深度 Proxy。
- 刷题主页一次刷新只解析一次 `xc_papers`。
- 对话输入框为空或短句时直接使用最小高度，避免 `scrollHeight` 强制整页同步布局。

## 四、回归与真机

- 相关定向回归通过：自动备份延迟/跳过/异步桥、runtime perf、备份轮换、会话读取、智能自定义刷题。
- `verify-release.ps1 -OfficialOnly`：**PASS**，版本 3.5.67。
- APK Signature Scheme v2：**Verified**。
- APK：`02_发布物/安装包/行测AI小助手-v3.5.67.apk`
- 大小：168,178,753 字节（160.39 MB）
- SHA-256：`EF3B61837C8C35B89AAE5B0BDB3D435BB04483DFD0E6AC61B016CC947CFB5DD1`
- MuMu：覆盖安装成功；`versionName=3.5.67-nh`、`versionCode=405067`；冷启动 490ms；进程存活；logcat 无 FATAL；截图 `output/verify/v3567_mumu_final.png` 显示登录门正常渲染。

## 五、仍存在的边界

- 云端自动同步若由用户主动开启，5 分钟周期会进入空闲调度；超大 durable 数据的首次上传仍可能产生一次性序列化与网络成本，这是完整图片卷面同步本身所需，不在自动原位备份的热路径中。
- 首次进入刷题/对话仍需建立页面组件、读取学习和消息状态并完成首屏渲染，实测长任务约 0.45 秒；后续切回已访问页会保留实例，不再重复挂载。
