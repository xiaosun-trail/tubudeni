# 「徒步的你」官网自动同步与版本迭代指南

线上官网地址：https://xenoomooo-bot.github.io/tubudeni/  
公开仓库：`https://github.com/xenoomooo-bot/tubudeni`

---

## 自动同步机制（3 种方式全部生效）

1. **AI 助手自动同步（`AGENTS.md` 项目规则已生效）**
   - 以后你在任何对话中让我给 App 修复 Bug、加新功能或发新版，我在完成代码与编译验证后，会**自动**更新 `CHANGELOG.md`、Xcode `MARKETING_VERSION`、`website/data/releases.json`（界面有大改时自动重截实机图）并推送到线上官网，无需每次提醒。

2. **Git 提交自动触发（`.githooks/post-commit` 已激活）**
   - 本仓库已设置 `git config core.hooksPath .githooks`。
   - 以后你本地 `git commit` 只要改了 `CHANGELOG.md`、`website/` 或 Xcode 版本号，钩子会自动在后台同步最新内容到线上官网（日志记录在 `.git/website-sync.log`）。

3. **手动一条命令发新版（`scripts/sync_release.py`）**
   ```bash
   python3 scripts/sync_release.py \
     --version v1.3.0 \
     --headline "支持离线语音导航与轨迹对比" \
     --summary "进一步增强无信号场景的徒步引导体验。" \
     --add "新增离线语音导航播报" \
     --opt "优化轨迹地图缩放流畅度" \
     --fix "修复部分机型海拔显示延迟" \
     --refresh-screenshots
   ```
   如果不加 `--version`，直接运行 `python3 scripts/sync_release.py`，则会把你手动编辑好的 `CHANGELOG.md` 同步到官网。
