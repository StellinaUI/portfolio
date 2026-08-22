<!DOCTYPE html>
<html lang="zh">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>刘诗怡 · Visual Design Portfolio</title>

<link href="https://g.alicdn.com/code/lib/daisyui/5.1.25/daisyui.css" rel="stylesheet" type="text/css"/>
<link href="https://g.alicdn.com/code/lib/daisyui/5.1.25/themes.css" rel="stylesheet" type="text/css"/>

<script src="https://g.alicdn.com/code/lib/react/17.0.2/umd/react.development.js"></script>
<script src="https://g.alicdn.com/code/lib/react-dom/17.0.2/umd/react-dom.development.js"></script>
<script src="https://g.alicdn.com/code/lib/react-router-dom/5.3.4/react-router-dom.js"></script>
<script src="https://g.alicdn.com/code/lib/tailwindcss-browser/4.1.13/index.global.js"></script>
<script src="https://g.alicdn.com/code/lib/babel-standalone/7.25.0/babel.min.js"></script>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&family=Noto+Serif+SC:wght@400;500;600&display=swap" rel="stylesheet">

<style type="text/tailwindcss">
  @theme {
    --color-paper: #FAFAF7;
    --color-paper-soft: #F2F2EE;
    --color-paper-card: #FFFFFF;
    --color-ink: #0F0F0F;
    --color-ink-soft: #3F3F3F;
    --color-ink-mute: #6B6B6B;
    --color-ink-faint: #A8A8A8;
    --color-accent: #1F3A2E;
    --color-accent-soft: #2E5544;
    --color-line: #E5E5E0;
    --color-edit-frame: #1F3A2E;
    --font-display: "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif;
    --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif;
    --font-serif: "Noto Serif SC", "Songti SC", serif;
    --font-mono: "JetBrains Mono", ui-monospace, monospace;
  }
</style>

<style>
  html, body {
    background: #FAFAF7;
    color: #0F0F0F;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "ss01", "cv01";
  }
  html { scroll-behavior: smooth; }
  section[id] { scroll-margin-top: 72px; }
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  body {
    margin: 0;
    padding: 0;
  }
  .font-display { font-family: "Inter", "PingFang SC", "Noto Sans SC", sans-serif; letter-spacing: -0.02em; }
  .font-serif-cn { font-family: "Noto Serif SC", "Songti SC", serif; }
  .font-mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
  .card {
    background: #FFFFFF;
    border: 1px solid #EAEAE4;
    border-radius: 16px;
  }
  .card-soft {
    background: #FFFFFF;
    border: 1px solid #EEEEE9;
    border-radius: 12px;
  }
  .divider { border: none; border-top: 1px solid #E5E5E0; }

  /* 编辑态样式 */
  .edit-mode .editable-block {
    position: relative;
    outline: 1px dashed rgba(196, 82, 58, 0.35);
    outline-offset: 8px;
    border-radius: 2px;
    transition: outline-color 0.2s;
  }
  .edit-mode .editable-block:hover {
    outline: 1px dashed rgba(196, 82, 58, 0.9);
  }
  .edit-mode [contenteditable="true"]:focus {
    outline: 1px solid #C4523A;
    outline-offset: 4px;
    background: rgba(196, 82, 58, 0.04);
  }
  .edit-mode [contenteditable="true"] {
    cursor: text;
  }
  .edit-mode [contenteditable="true"]:not(:focus):hover {
    background: rgba(196, 82, 58, 0.05);
    box-shadow: 0 0 0 3px rgba(196, 82, 58, 0.05);
    border-radius: 2px;
  }

  .block-toolbar {
    position: absolute;
    top: -14px;
    right: -14px;
    display: flex;
    gap: 4px;
    background: #1A1A1A;
    color: #F5F1EB;
    padding: 4px;
    border-radius: 2px;
    font-family: "JetBrains Mono", monospace;
    font-size: 10px;
    letter-spacing: 0.05em;
    z-index: 10;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s;
  }
  .edit-mode .editable-block:hover .block-toolbar,
  .edit-mode .editable-block:focus-within .block-toolbar {
    opacity: 1;
    pointer-events: auto;
  }
  .block-toolbar button {
    padding: 4px 6px;
    background: transparent;
    color: inherit;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
  }
  .block-toolbar button:hover {
    background: rgba(255,255,255,0.15);
  }
  .block-toolbar button.danger:hover {
    background: #C4523A;
  }

  /* 图片占位 */
  .photo-placeholder {
    background: linear-gradient(135deg, #EDE7DC 0%, #E8DED0 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #B8B0A5;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    letter-spacing: 0.1em;
  }

  /* 滚动条 */
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #D9D1C2; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #B8B0A5; }

  /* modal */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(26,26,26,0.5);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
  }

  /* 淡入 */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-up { animation: fadeUp 0.5s ease forwards; }

  /* 分割线 */
  .rule { border: none; border-top: 1px solid #D9D1C2; margin: 0; }

  /* focus */
  input:focus, textarea:focus {
    outline: none;
  }

  /* 简单印刷标记 */
  .index-num {
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    color: #8A8A8A;
    letter-spacing: 0.1em;
  }
</style>
</head>
<body>
<div id="root"></div>

<script>
  window.__SHAPE__ = {
    pages: {},
    context: null,
    layout: null,
    router: null,
    canvas: null,
  }
</script>

<script src="components/data.jsx" type="text/babel"></script>
<script src="components/EditableBlock.jsx" type="text/babel"></script>
<script src="components/HomeView.jsx" type="text/babel"></script>
<script src="components/ProjectView.jsx" type="text/babel"></script>
<script src="components/EditPanel.jsx" type="text/babel"></script>
<script src="components/App.jsx" type="text/babel"></script>

<script type="text/babel">
  const rootEl = document.getElementById('root');
  ReactDOM.render(React.createElement(window.__SHAPE__.App), rootEl);
</script>
</body>
</html>
