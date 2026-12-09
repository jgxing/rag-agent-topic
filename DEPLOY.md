# 部署说明：把本站发布到 GitHub Pages

本站是纯静态网站（HTML＋CSS＋少量原生 JS，无构建步骤、无外部 CDN 与外部字体），可直接托管在 GitHub Pages，也可放在任何静态文件服务器上离线打开。

## 一、新建仓库并推送

1. 在 GitHub 上新建一个仓库（例如命名为 `rag-agent-topic`），不要勾选自动生成 README（本地已有完整文件）。
2. 把本站目录（`rag-agent-site/`）内的全部文件作为仓库内容推送。注意保留隐藏文件 `.nojekyll`（它让 GitHub Pages 跳过 Jekyll 处理，原样发布本站文件）。

```bash
cd rag-agent-site
git init
git add -A
git commit -m "发布《实操专题二：RAG 知识库构建与智能体（Agent）开发实战》专题网站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/rag-agent-topic.git
git push -u origin main
```

## 二、在仓库设置中开启 Pages

1. 打开仓库页面，进入 **Settings → Pages**。
2. 在 **Build and deployment** 中，Source 选择 **Deploy from a branch**。
3. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待一两分钟，页面顶部会显示站点已发布的访问地址。

## 三、访问地址形式

- 仓库站点地址为：`https://<你的用户名>.github.io/rag-agent-topic/`
- 首页为该地址根路径（`index.html`），各讲地址形如 `https://<你的用户名>.github.io/rag-agent-topic/lec01.html`。
- 本站全部链接与资源均为相对路径，放在仓库子路径下也能正常打开；把整个目录改名或搬到其他子路径托管同样可用。

## 四、本地预览

在本站目录下起一个静态服务器即可（任选其一）：

```bash
cd rag-agent-site
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000/
```

也可以直接双击 `index.html` 用浏览器打开（相对路径设计，本地文件方式同样可读）。

## 五、更新内容

正文如有修订，先更新 Markdown 导出稿并重新生成 HTML，再把变更后的文件提交推送，GitHub Pages 会自动重新发布，无需改动任何设置。
