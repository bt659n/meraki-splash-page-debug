export default {
  async fetch(request, env, ctx) {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Meraki Splash Page (Debug Sandbox)</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        :root { --primary-color: #1abc9c; --error-color: #e74c3c; }
        body { font-family: -apple-system, sans-serif; background: #f0f2f5; margin: 0; padding: 15px; display: flex; flex-direction: column; align-items: center; }
        
        /* 整体容器拉宽，PC端双栏布局 */
        .container { 
            max-width: 950px; 
            width: 100%; 
            background: #fff; 
            border-radius: 12px; 
            box-shadow: 0 4px 15px rgba(0,0,0,0.1); 
            padding: 30px; 
            box-sizing: border-box; 
            margin-top: 20px; 
            display: flex;
            flex-direction: column;
        }

        h1 { font-size: 24px; text-align: center; color: #333; margin-top: 0; margin-bottom: 5px; }
        .mode-badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-bottom: 20px; }
        .mode-click { background: #e8f8f5; color: #1abc9c; }
        .mode-signon { background: #ebf5fb; color: #3498db; }
        
        .alert-error { background: #fdedec; color: var(--error-color); padding: 12px; border-radius: 6px; font-size: 14px; margin-bottom: 20px; border-left: 4px solid var(--error-color); display: none; }
        
        .field { margin-bottom: 15px; text-align: left; }
        label { display: block; font-size: 13px; margin-bottom: 5px; color: #555; }
        input { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box; font-size: 14px; }
        
        .btn-primary { width: 100%; border-radius: 6px; border: none; padding: 15px; font-size: 16px; font-weight: bold; cursor: pointer; background: var(--primary-color); color: #fff; transition: opacity 0.2s; margin-top: 10px; }
        .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        
        /* 日志控制台样式 */
        .log-section { margin-top: 25px; border-top: 1px dashed #ccc; padding-top: 15px; }
        .log-console { 
            font-family: monospace; 
            font-size: 11px; 
            background: #1e272e; 
            color: #dcdde1; 
            padding: 12px; 
            border-radius: 6px; 
            max-height: 220px; 
            overflow-y: auto; 
            text-align: left; 
            border: 1px solid #2f3640; 
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.3); 
            white-space: pre-wrap; 
            word-break: break-all;
        }
        .log-entry { margin-bottom: 6px; line-height: 1.4; }
        .log-info { color: #00a8ff; }
        .log-success { color: #4cd137; }
        .log-warn { color: #fbc531; }
        .log-error { color: #e84118; }

        .debug-section { margin-top: 20px; border-top: 1px dashed #ccc; padding-top: 15px; }
        .debug-title { font-size: 13px; font-weight: bold; color: #888; margin-bottom: 10px; display: flex; justify-content: space-between; }
        .param-grid { font-family: monospace; font-size: 11px; background: #f8f9fa; padding: 10px; border-radius: 4px; color: #666; word-break: break-all; }
        .param-row { margin-bottom: 5px; border-bottom: 1px solid #eee; padding-bottom: 2px; }
        .param-key { color: #2980b9; font-weight: bold; }

        /* Meraki 结果回传监控板样式 */
        .cloud-status-box {
            padding: 15px;
            border-radius: 6px;
            font-size: 13px;
            line-height: 1.5;
            text-align: left;
        }
        .status-idle {
            background: #f8f9fa;
            border-left: 4px solid #7f8c8d;
            color: #7f8c8d;
        }
        .status-triggered {
            background: #ebf5fb;
            border-left: 4px solid #3498db;
            color: #2c3e50;
        }
        .status-error {
            background: #fdedec;
            border-left: 4px solid var(--error-color);
            color: #c0392b;
        }

        /* 沙盒弹窗(Modal) 样式 */
        .modal {
            display: none; 
            position: fixed; 
            z-index: 1000; 
            left: 0;
            top: 0;
            width: 100%; 
            height: 100%; 
            background-color: rgba(0,0,0,0.65); 
            backdrop-filter: blur(4px);
            justify-content: center;
            align-items: center;
        }
        .modal-content {
            background-color: #fff;
            border-radius: 12px;
            width: 90%;
            max-width: 550px;
            display: flex;
            flex-direction: column;
            box-shadow: 0 5px 30px rgba(0,0,0,0.3);
            overflow: hidden;
            padding: 25px;
            text-align: center;
        }
        .modal-title {
            font-size: 18px;
            font-weight: bold;
            color: #2c3e50;
            margin-bottom: 15px;
        }
        .modal-body {
            font-size: 14px;
            color: #555;
            line-height: 1.6;
            margin-bottom: 20px;
            word-break: break-all;
        }
        .modal-url {
            background: #f8f9fa;
            padding: 10px;
            border-radius: 6px;
            border: 1px solid #e1e8ed;
            font-family: monospace;
            font-size: 12px;
            margin-top: 10px;
            color: #2980b9;
        }
        .modal-footer {
            display: flex;
            justify-content: center;
            gap: 10px;
        }
        .btn-modal-close {
            background: #95a5a6;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
        }
        .btn-modal-link {
            background: var(--primary-color);
            color: white;
            text-decoration: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-weight: bold;
            display: inline-block;
        }

        /* 移入箱内的排障文档超链接（防止被手机CNA屏幕裁剪） */
        .footer-doc {
            margin-top: 20px;
            border-top: 1px dashed #eee;
            padding-top: 15px;
            font-size: 12px;
            color: #7f8c8d;
            text-align: left;
            line-height: 1.6;
        }
        .footer-doc a {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: bold;
        }
        .footer-doc a:hover {
            text-decoration: underline;
        }

        /* 智能开关样式 */
        .config-row {
            margin-top: 15px; 
            display: flex; 
            align-items: center; 
            justify-content: space-between; 
            font-size: 12px; 
            color: #666;
            background: #fdfefe;
            padding: 8px 12px;
            border-radius: 6px;
            border: 1px solid #ebf5fb;
        }

        /* 媒体查询：大屏幕下变双栏 */
        @media (min-width: 768px) {
            .container {
                flex-direction: row;
                gap: 30px;
            }
            .main-panel {
                flex: 1.2;
                border-right: 1px dashed #eee;
                padding-right: 30px;
            }
            .side-panel {
                flex: 0.8;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }
            .debug-section {
                margin-top: 0;
                border-top: none;
                padding-top: 0;
            }
        }
    </style>
</head>
<body>

<div class="container">
    <div class="main-panel">
        <h1>Meraki Splash Page</h1>
        <div style="text-align: center;">
            <div id="modeDisplay" class="mode-badge">Detecting Configuration...</div>
        </div>

        <div id="errorBox" class="alert-error">
            Invalid username or password. Please try again.
        </div>

        <form id="authForm" method="POST">
            <div id="signonFields" style="display: none;">
                <div class="field">
                    <label>Username</label>
                    <input type="text" name="username" placeholder="Enter your username" id="userInput">
                </div>
                <div class="field">
                    <label>Password</label>
                    <input type="password" name="password" placeholder="Enter your password" id="passInput">
                </div>
            </div>

            <button type="submit" id="submitBtn" class="btn-primary">Connect to Wi-Fi</button>

            <div class="config-row">
                <label style="display: flex; align-items: center; cursor: pointer; user-select: none;">
                    <input type="checkbox" id="sandboxToggle" style="width: auto; margin-right: 8px;">
                    Enable Redirect Sandbox (PC Only)
                </label>
                <span id="mobileWarning" style="color: #e67e22; display: none; font-weight: bold;">⚠️ Mobile CNA Mode</span>
            </div>
        </form>

        <div class="log-section">
            <div class="debug-title">
                <span>System Logs (Flow Trace)</span>
                <span style="color: #95a5a6; cursor: pointer;" onclick="document.getElementById('logConsole').innerHTML=''">[Clear]</span>
            </div>
            <div id="logConsole" class="log-console">
                </div>
        </div>

        <div class="footer-doc">
            <strong>💡 Troubleshooting Reference:</strong><br>
            <a href="https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/MR_Splash_Page/Splash_Page_Traffic_Flow_and_Troubleshooting" target="_blank">
                Meraki Splash Page Traffic Flow and Troubleshooting Guide
            </a>
        </div>
    </div>

    <div class="side-panel">
        <div class="debug-section">
            <div class="debug-title">
                <span>Meraki Cloud Callback Monitor</span>
            </div>
            <div id="cloudStatus" class="cloud-status-box status-idle">
                Awaiting client submission handshake...
            </div>
        </div>

        <div class="debug-section">
            <div class="debug-title">
                <span>URL Analysis & Parameters</span>
                <span id="apStatus" style="color: #27ae60;">● Online</span>
            </div>
            <div id="paramList" class="param-grid">
                Loading parameters...
            </div>
        </div>
    </div>
</div>

<div id="sandboxModal" class="modal">
    <div class="modal-content">
        <div class="modal-title">🚀 Request Dispatched!</div>
        <div class="modal-body">
            To bypass Meraki security frame restrictions (X-Frame-Options), the authentication request has been sent to a <b>New Tab</b>.<br>
            The current console page is locked so you can continue monitoring the flow and diagnostic logs here.
            <div id="targetUrlText" class="modal-url">Waiting for URL...</div>
        </div>
        <div class="modal-footer">
            <button type="button" id="closeModalBtn" class="btn-modal-close">Back to Console</button>
            <a id="targetUrlLink" href="#" target="_blank" class="btn-modal-link">Manual Open</a>
        </div>
    </div>
</div>

<script>
    (function () {
        const params = new URLSearchParams(window.location.search);
        
        // 1. 核心参数提取
        const loginUrl = params.get('login_url');       
        const baseGrantUrl = params.get('base_grant_url'); 
        const continueUrl = params.get('continue_url') || params.get('user_continue_url') || "https://google.com";
        const errorCode = params.get('error_code') || params.get('login_failure'); 

        // 2. DOM 元素获取
        const modeDisplay = document.getElementById('modeDisplay');
        const signonFields = document.getElementById('signonFields');
        const authForm = document.getElementById('authForm');
        const submitBtn = document.getElementById('submitBtn');
        const errorBox = document.getElementById('errorBox');
        const paramList = document.getElementById('paramList');
        const userInput = document.getElementById('userInput');
        const passInput = document.getElementById('passInput');
        const logConsole = document.getElementById('logConsole');
        const cloudStatus = document.getElementById('cloudStatus');
        
        // 智能开关DOM
        const sandboxToggle = document.getElementById('sandboxToggle');
        const mobileWarning = document.getElementById('mobileWarning');

        // 弹窗元素获取
        const sandboxModal = document.getElementById('sandboxModal');
        const closeModalBtn = document.getElementById('closeModalBtn');
        const targetUrlText = document.getElementById('targetUrlText');
        const targetUrlLink = document.getElementById('targetUrlLink');

        // 日志打印工具
        function log(message, type) {
            type = type || 'info';
            const time = new Date().toLocaleTimeString();
            const logEntry = document.createElement('div');
            logEntry.className = 'log-entry log-' + type;
            logEntry.innerText = '[' + time + '] ' + message;
            logConsole.appendChild(logEntry);
            logConsole.scrollTop = logConsole.scrollHeight; 
            console.log('[' + type.toUpperCase() + '] ' + message);
        }

        // 关闭弹窗
        closeModalBtn.addEventListener('click', function() {
            sandboxModal.style.display = "none";
            log("Sandbox modal closed. Ready for next test.", "info");
        });

        log("Portal script initialized. Parsing AP parameters...", "info");

        // 智能客户端检测：如果是手机，禁止 Sandbox 模式
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        if (isMobile) {
            sandboxToggle.checked = false;
            sandboxToggle.disabled = true;
            mobileWarning.style.display = "inline";
            log("Mobile client detected. Disabled sandbox redirection to ensure captive browser (CNA) compatibility.", "warn");
        } else {
            sandboxToggle.checked = true; // 默认电脑端开启沙盒方便调试
            log("Desktop client detected. Sandbox redirect active.", "info");
        }

        // 3. 解析所有 URL 参数并展示
        let htmlContent = "";
        let paramCount = 0;
        params.forEach((value, key) => {
            htmlContent += '<div class="param-row"><span class="param-key">' + key + ':</span> ' + value + '</div>';
            paramCount++;
        });
        paramList.innerHTML = htmlContent || "No parameters detected.";
        
        if (paramCount > 0) {
            log('Successfully parsed ' + paramCount + ' parameters from AP request.', "success");
        } else {
            log("No query parameters found in current URL.", "warn");
        }

        // 4. 处理并输出登录失败反馈 (Meraki 认证失败回传监测)
        if (errorCode) {
            errorBox.style.display = "block";
            log('[CRITICAL] Received authentication callback from Meraki Cloud!', "error");
            log('Authentication FAILED. Error Code from Cloud: ' + errorCode, "error");

            // 智能转换常见的 Meraki 错误原因
            let friendlyError = "Unknown error occurred during cloud verification.";
            if (errorCode === "invalid_credentials" || errorCode === "credentials_mismatch") {
                friendlyError = "The username or password provided does not match Meraki records.";
            } else if (errorCode === "missing_parameters") {
                friendlyError = "The request was missing mandatory CAPTIVE query parameters.";
            } else if (errorCode === "network_error") {
                friendlyError = "The Access Point failed to establish contact with Meraki Auth Cloud.";
            } else if (errorCode === "radius_timeout") {
                friendlyError = "The downstream RADIUS Server timed out during handshake.";
            }

            // 更新状态监控面板
            cloudStatus.className = "cloud-status-box status-error";
            cloudStatus.innerHTML = "<strong>Status: Authentication Failed</strong><br>" +
                                    "• Error Code: <code style='color:#e74c3c;font-weight:bold;'>" + errorCode + "</code><br>" +
                                    "• Reason: " + friendlyError + "<br><br>" +
                                    "<small style='color:#95a5a6;'>(To retry, submit the form credentials again.)</small>";
        } else {
            log("No session error codes returned from cloud. Awaiting client action.", "success");
            cloudStatus.className = "cloud-status-box status-idle";
            cloudStatus.innerHTML = "<strong>Status: Idle / Awaiting</strong><br>Awaiting user submission. No error callback is present in the current URL query.";
        }

        // 5. 探测 AP 模式逻辑
        if (loginUrl) {
            // --- Sign-on 模式 ---
            modeDisplay.innerText = "MODE: SIGN-ON (EXCAP)";
            modeDisplay.classList.add("mode-signon");
            signonFields.style.display = "block";
            userInput.required = true;
            passInput.required = true;
            
            authForm.action = loginUrl;
            log("Configured for SIGN-ON (EXCAP) mode.", "info");
            log('Bound Form Action (Target Gateway): ' + loginUrl, "info");

            // 将 continue_url 注入表单
            const hiddenInput = document.createElement('input');
            hiddenInput.type = 'hidden';
            hiddenInput.name = 'continue_url';
            hiddenInput.value = continueUrl;
            authForm.appendChild(hiddenInput);
            log('Injected continuation route payload: ' + continueUrl, "info");

            // 拦截并记录 Sign-on 提交流程
            let isSubmitting = false;
            authForm.addEventListener('submit', function(e) {
                if (!isSubmitting) {
                    e.preventDefault(); // 拦截原生动作以允许日志流输出
                    
                    log("Submit triggered. Collecting user credentials...", "info");
                    log('Prepared Payload -> Username: "' + userInput.value + '"', "info");
                    
                    // 密码安全掩码输出
                    const maskedPass = "*".repeat(passInput.value.length);
                    log('Prepared Payload -> Password: "' + maskedPass + '" (Secured)', "info");

                    const useSandbox = sandboxToggle.checked;

                    if (useSandbox) {
                        // 1. 【PC 调试模式】：弹窗并往新窗口提交
                        authForm.target = "_blank";
                        targetUrlText.innerText = "Posting Secure Data to: " + loginUrl;
                        targetUrlLink.href = "#"; 
                        targetUrlLink.style.display = "none";
                        sandboxModal.style.display = "flex";

                        cloudStatus.className = "cloud-status-box status-triggered";
                        cloudStatus.innerHTML = "<strong>Status: Sandbox Handshake</strong><br>Transmitting credentials safely to New Tab...";
                        log('Posting credentials payload to Meraki Gateway (New Tab Sandbox) in 1.5s...', "success");
                    } else {
                        // 2. 【手机兼容模式】：直接在本窗口提交，保证100%登录成功
                        authForm.target = "_self";
                        submitBtn.disabled = true;
                        submitBtn.innerText = "Connecting...";

                        cloudStatus.className = "cloud-status-box status-triggered";
                        cloudStatus.innerHTML = "<strong>Status: Direct Handshake</strong><br>Submitting credentials inside current window for device compatibility...";
                        log('Posting credentials payload to Meraki Gateway (Direct Submit) in 1.5s...', "success");
                    }

                    isSubmitting = true;
                    setTimeout(() => {
                        log("HTTP POST successfully dispatched. Redirecting...", "success");
                        authForm.submit(); // 1.5秒后正式触发网络请求
                        
                        if (useSandbox) {
                            isSubmitting = false; // 仅沙盒模式重置，方便PC多次调试
                        }
                    }, 1500);
                }
            });

        } else if (baseGrantUrl) {
            // --- Click-through 模式 ---
            modeDisplay.innerText = "MODE: CLICK-THROUGH";
            modeDisplay.classList.add("mode-click");
            log("Configured for CLICK-THROUGH (1-Click) mode.", "info");
            
            authForm.onsubmit = function(e) {
                e.preventDefault(); // 拦截跳转
                
                log("Submission triggered. Initiating grant sequence...", "info");
                log('Base Grant Server: ' + baseGrantUrl, "info");
                log('Encoding success redirection hook: ' + continueUrl, "info");
                
                // 拼接跳转地址
                let finalUrl = baseGrantUrl;
                finalUrl += (finalUrl.includes('?') ? '&' : '?') + "continue_url=" + encodeURIComponent(continueUrl);
                
                log('Generated Redirect Route: ' + finalUrl, "info");
                
                const useSandbox = sandboxToggle.checked;

                if (useSandbox) {
                    // 1. 【PC 调试模式】：弹窗并在新窗口打开
                    targetUrlText.innerText = finalUrl;
                    targetUrlLink.href = finalUrl;
                    targetUrlLink.style.display = "inline-block";
                    sandboxModal.style.display = "flex";

                    cloudStatus.className = "cloud-status-box status-triggered";
                    cloudStatus.innerHTML = "<strong>Status: Sandbox Redirection</strong><br>Routing to Wi-Fi Grant Server in New Tab...";
                    log('Opening Wi-Fi Grant URL in a new window in 1.5s...', "success");

                    setTimeout(() => {
                        log("Window dispatch executed.", "success");
                        window.open(finalUrl, '_blank');
                    }, 1500);
                } else {
                    // 2. 【手机兼容模式】：在本窗口直接跳转
                    submitBtn.disabled = true;
                    submitBtn.innerText = "Authorizing...";

                    cloudStatus.className = "cloud-status-box status-triggered";
                    cloudStatus.innerHTML = "<strong>Status: Direct Redirection</strong><br>Routing directly in current page...";
                    log('Opening Wi-Fi Grant URL (Direct Redirect) in 1.5s...', "success");

                    setTimeout(() => {
                        log("Executing same-page redirection now. Leaving page...", "success");
                        window.location.href = finalUrl; // 本页面正常跳转
                    }, 1500);
                }
            };

        } else {
            // --- 未探测到 Meraki 环境 ---
            modeDisplay.innerText = "MODE: UNKNOWN / LOCAL TEST";
            submitBtn.disabled = true;
            document.getElementById('apStatus').innerText = "○ Disconnected";
            document.getElementById('apStatus').style.color = "#888";
            log("WARNING: Page running outside of Meraki Captive Portal environment.", "warn");
            log("Forms and submits are disabled due to missing 'login_url' or 'base_grant_url'.", "warn");
        }

    })();
</script>

</body>
</html>`;

    return new Response(htmlContent, {
      headers: {
        "content-type": "text/html;charset=UTF-8",
      },
    });
  },
};
