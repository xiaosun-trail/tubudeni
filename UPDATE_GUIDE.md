# 「徒步的你」官网发布与后续版本迭代指南

本目录 `website/` 是 100% 纯静态网站（零 Google Fonts、零境外 CDN 依赖），**中国大陆用户可直接秒开**，微信/小红书内置浏览器也可正常打开。

---

## 一、后续如何更新 App 版本迭代（30 秒搞定）

每次 App 发新版时，只需要修改 **`website/data/releases.json`**（如有新截图，放到 `website/assets/screens/`）：

1. 更新顶部的 `app.latestVersion` 和 `app.updatedAt`（例如改成 `"v1.3.0"` 和 `"2027-01-15"`）。
2. 在 `releases` 数组**最前面**插入一个新版本对象：
   ```json
   {
     "version": "v1.3.0",
     "date": "2027-01-15",
     "tag": "最新版本",
     "headline": "本次迭代的一句话标题",
     "summary": "简短介绍本次更新背景与体验提升。",
     "changes": [
       { "type": "新增", "text": "新功能说明" },
       { "type": "优化", "text": "体验优化说明" },
       { "type": "修复", "text": "问题修复说明" }
     ],
     "screenshots": [
       "assets/screens/01-discover.jpg"
     ]
   }
   ```
3. 把之前那个版本的 `"tag"` 从 `"最新版本"` 改成 `"历史版本"`（或 `"功能迭代"`）。
4. 推送代码到仓库（或重新上传 `website/` 目录），网站即自动刷新为新版本！

---

## 二、推荐的中国大陆可访问发布方式

| 平台 | 国内直连稳定性 | 自动更新（Git Push） | 费用 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| **腾讯云 EdgeOne Pages**（最推荐） | ⭐⭐⭐⭐⭐ 国内节点极快 | 支持关联 GitHub/Gitee | 免费额度充足 | 专为国内加速，绑定自有域名或默认测试域均流畅 |
| **阿里云 ESA Pages** | ⭐⭐⭐⭐⭐ 国内节点极快 | 支持关联 GitHub | 免费版可用 | 国内大厂边缘托管，支持静态目录一键部署 |
| **GitHub Pages** | ⭐⭐⭐⭐ 国内大多可打开 | 原生 `git push` 自动部署 | 完全免费 | 适合直接托管，也可作为上游同步给腾讯云 EdgeOne |
| **Cloudflare Pages** | ⭐⭐⭐⭐⭐（需绑自定义域名） | 原生 `git push` 自动部署 | 免费无限流量 | 注意默认 `*.pages.dev` 国内不稳定，绑定自己的域名后国内流畅 |

### 本地预览命令
```bash
cd website && python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```
