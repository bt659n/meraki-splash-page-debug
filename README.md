# 🚀 Cloudflare Worker: Meraki Captive Portal Debug Sandbox

一个基于 Cloudflare Workers 部署的 **Cisco Meraki 无线热点认证页面（Splash Page）交互式沙盒调试工具**。

该工具专门用于解决企业在定制 Meraki 认证页面时面临的“真机环境难复现、生产报错无日志、跨域框架限制（X-Frame-Options）”等痛点。它同时兼容 **Click-through（一键放行）** 与 **Sign-on（EXCAP 凭据认证）** 双模式，并集成了前端自研的流量追踪日志控制台。

---

## 🎯 解决的核心痛点

1. **零硬件调试**：无需守在物理 AP 下，通过模拟 Meraki 传入的 URL 参数即可进行全流程交互测试。
2. **手机 CNA 浏览器兼容保护**：自动识别 iOS Captive Network Assistant 或 Android 强跳门户浏览器，智能停用调试沙盒，确保真机生产环境 100% 成功重定向。
3. **绕过 X-Frame-Options 限制**：在 PC 端调试时提供“重定向沙盒弹窗”机制，允许在不破坏原控制台日志的前提下，在新标签页进行握手数据提交。
4. **可视化排障面板**：将复杂的 Meraki 云端回传错误码（如 `invalid_credentials`、`radius_timeout` 等）翻译为人类可读的排障建议。

---

## ✨ 核心特性

* 🌍 **极速边缘部署**：基于 Cloudflare Workers，全球延迟极低，秒级上线。
* 🔄 **双模式自适应架构**：
  * **Sign-on (EXCAP)**：自动检测 `login_url`，激活用户名/密码输入框，支持注入 `continue_url` 并异步提交 Payload。
  * **Click-through**：自动检测 `base_grant_url`，一键拼接、动态编码放行路由进行跳转。
* 💻 **PC 端双栏控制台**：
  * **左侧主面板**：热点登录表单 + **System Logs (Flow Trace)** 实时数据流日志。
  * **右侧监控板**：**Meraki Cloud Callback Monitor**（云端状态监控）+ **URL Analysis**（AP 参数全量明文拆解）。
* 🎨 **自适应响应式设计**：完美适配 PC 双栏调试与手机端单栏真机入网体验。

---

## 🛠️ 快速部署

### 方式 1：使用 Cloudflare Dashboard (最快)

1. 登录你的 [Cloudflare 控制台](https://dash.cloudflare.com/)。
2. 进入 **Workers & Pages** -> 点击 **Create Application** -> **Create Worker**。
3. 命名你的 Worker 并点击 Deploy。
4. 点击 **Edit Code**，将本仓库中的 `index.js`（即你的 `export default { ... }` 代码）全选复制替换进去。
5. 点击 **Save and Deploy** 即可发布。

### 方式 2：使用 Wrangler CLI 部署

如果你习惯本地开发，可以使用 Wrangler：

```bash
# 克隆项目 (示例)
git clone <your-repo-url>
cd <your-repo-name>

# 登录 Cloudflare
npx wrangler login

# 部署至边缘节点
npx wrangler deploy
