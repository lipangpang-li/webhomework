# 实训 10：社区平台部署与测试指南

> 实训主题：HTML 网页上传和测试  
> 部署对象：整个 `web_code` 实训作品集  
> 实训 10 页面：`training10_web_upload_test/community.html`

本项目使用 HTML、CSS、JavaScript 和 Bootstrap 5 实现。根目录的 `index.html` 是实训总览入口，实训 10 是一个社区平台，包含登录注册、动态发布、搜索、点赞、评论、分享、关注和消息记录等交互，数据保存在浏览器 `localStorage` 中。发布框仅在登录后的“动态”页显示，动态正文与可选标签分开填写；私信用于分享动态和接收关注等系统通知，不是自由文本聊天。

网站使用说明见 [guide.html](../guide.html)，包含通用导航、登录账号、表单要求、特色互动及数据注意事项。

## 一、上传前的文件结构

必须从 `web_code` 根目录上传，不能只上传 `training10_web_upload_test` 子目录，否则根目录缺少 `index.html`，主入口和其他实训链接会失效。

```text
web_code/
├── index.html                         # 实训总览入口
├── guide.html                         # 网站使用说明
├── training1_report/                  # 实训 1 报告
├── training2_multimedia/              # 实训 2
├── training3_form_login/              # 实训 3
├── training4_news_list/               # 实训 4
├── training5_resume_base/             # 实训 5
├── training6_resume_new/              # 实训 6
├── training7_slideshow/               # 实训 7
├── training8_personal_web/            # 实训 8
├── training9_layout/                  # 实训 9
├── training10_web_upload_test/
│   ├── community.html                 # 实训 10 页面
│   ├── community.css                  # 页面样式
│   ├── community.js                   # 页面交互与本地数据
│   ├── deploy.sh                      # 部署整个 web_code 的脚本
│   ├── README.md                      # 本说明
│   ├── web_upload_test.md             # 实验报告 Markdown 源稿
│   ├── web_upload_test.docx           # 实验报告 Word 文档
│   └── screenshots/                   # Git、部署、浏览器及交互实测截图
├── training11_personal/               # 实训 11
└── training12_ai_personal/            # 实训 12
```

上传前检查：

- [ ] 根目录存在 `index.html`。
- [ ] `community.html`、`community.css`、`community.js` 均已包含。
- [ ] 实训 1—12 的目录及页面资源均已包含。
- [ ] 文件名和相对路径的大小写一致。
- [ ] 已知晓 Bootstrap、Bootstrap Icons 和 Picsum 图片依赖网络访问。

## 二、本地预览

在 `web_code` 根目录启动静态服务器：

```bash
python -m http.server 8000
```

浏览器访问：

```text
http://localhost:8000/
http://localhost:8000/training10_web_upload_test/community.html
```

不建议只双击 HTML 文件进行全部测试，应同时通过本地 HTTP 服务检查相对路径和页面跳转。

已完成本地登录、发布、点赞、评论和数据持久化验证，实测截图位于：

```text
training10_web_upload_test/screenshots/community-login.jpg
training10_web_upload_test/screenshots/community-home.jpg
training10_web_upload_test/screenshots/community-interaction.jpg
```

这些截图仅作为本地功能预验证证据，不能替代真实 GitHub Pages 地址上的部署和兼容性测试。

## 三、使用脚本推送到 GitHub

### 1. 配置脚本

打开 `training10_web_upload_test/deploy.sh`，修改：

```bash
USERNAME="your-username"       # 改为真实 GitHub 用户名
REPO="web-design-training"     # 改为真实仓库名
BRANCH="main"
```

脚本会自动切换到整个 `web_code` 根目录，因此不会因为从实训 10 子目录执行而漏传主入口或其他实训文件。

### 2. 执行脚本

在 Git Bash 中进入 `web_code` 根目录后执行：

```bash
bash training10_web_upload_test/deploy.sh
```

脚本会完成：初始化仓库、提交文件、配置 `origin` 并推送到指定分支。执行前需要本机已安装 Git，并已完成 GitHub 身份验证。

也可以在 `web_code` 根目录手动执行：

```bash
git init
git add .
git commit -m "feat: upload web training portfolio"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

如果已经关联过 `origin`，不要重复执行 `git remote add`，应检查或更新原远程地址。

## 四、配置 GitHub Pages

1. 打开 GitHub 仓库的 **Settings → Pages**。
2. **Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，然后保存。
4. 在 **Actions** 中等待部署工作流成功。
5. 回到 **Settings → Pages**，复制实际访问地址。

默认地址形式：

```text
实训总览：
https://<username>.github.io/<repo>/

实训 10：
https://<username>.github.io/<repo>/training10_web_upload_test/community.html
```

实际部署信息如下：

```text
实际总览地址：https://lipangpang-li.github.io/webhomework/
实际实训 10 地址：https://lipangpang-li.github.io/webhomework/training10_web_upload_test/community.html
部署证据对应提交：e4a2631 Restore training12 overview links
部署工作流：pages-build-deployment #5 completed successfully
部署完成时间：2026-12-06 21:00（UTC+8，工作流耗时 44 秒）
```

### 自定义域名（可选）

没有自有域名时可以留空，不影响 GitHub Pages 默认地址使用。若需要自定义域名，在仓库根目录添加 `CNAME`，配置 DNS CNAME 记录，再在 Pages 设置中填写域名并启用 HTTPS。

## 五、部署后测试记录

以下结果依据真实部署地址上的操作及截图整理，不能仅凭本地页面填写“通过”。多浏览器测试日期为 2026-12-06，交互截图于 2026-12-07 补充整理。

### 浏览器与设备

| 测试环境 | 测试内容 | 实测结果 |
| --- | --- | --- |
| Chrome 158.0.8127.90 | 实训 10 页面及核心内容显示 | 通过，导航、动态列表和推荐关注正常显示 |
| Edge 158.0.4370.61 | 实训 10 页面、核心内容及返回链接 | 通过 |
| Firefox 146.0.1 | 实训 10 页面、核心内容及返回链接 | 通过 |

### 页面与功能

- [x] 实训 10 的直接地址能打开，不出现 404。
- [x] “返回实训总览”指向根目录 `index.html`。
- [x] 使用 `alice / 123` 登录成功，错误账号或密码会显示提示。
- [x] 新用户注册后自动登录并显示成功提示。
- [x] 填写正文和可选标签后能发布动态，新动态显示在列表顶部。
- [x] 正文与标签均留空时提示“请先填写动态正文”。
- [x] 点赞后图标和数量更新。
- [x] 输入作者关键词 `bob` 后仅显示该作者的动态。
- [x] 关注后显示成功提示，私信页保留系统通知。
- [x] Console 未见 JavaScript 报错。

## 六、已保存与待补充的实训证据

- [x] GitHub 仓库文件列表，能看到根目录 `index.html` 和各实训目录。
- [x] Settings → Pages 配置页面。
- [x] Actions 部署成功页面。
- [x] 实际网站实训 10 页面及返回链接。
- [x] Chrome、Edge、Firefox 浏览器测试截图。
- [x] 登录、注册、发布、空内容校验、点赞、搜索、关注和私信记录截图。
- [x] Console 无脚本报错截图。
- [ ] 不同视口及真实手机测试截图。
- [ ] 评论提交、动态分享及数据持久化补充截图。
- [ ] Network 资源无 404 的截图。

截图统一保存在 `screenshots/`。完整图题、测试结果和证据编号见 `web_upload_test.md` 与 `web_upload_test.docx`。

## 七、常见问题

| 问题 | 排查方法 |
| --- | --- |
| 根地址显示 404 | 确认上传的是整个 `web_code`，根目录有 `index.html`，Pages 分支和 `/ (root)` 配置正确 |
| 实训 10 显示 404 | 检查目录名必须为 `training10_web_upload_test`，文件名必须为 `community.html` |
| CSS 或 JS 不生效 | 检查相对路径和大小写，在开发者工具 Network 中检查 404 |
| 图标或头像不显示 | 检查网络能否访问 `cdn.jsdelivr.net` 和 `picsum.photos` |
| 数据没有保存 | 当前项目使用浏览器 `localStorage`；清理浏览器数据会丢失记录，换浏览器或设备不会自动共享数据 |
| 推送被拒绝 | 检查 GitHub 身份验证、远程地址和分支；不要直接强制推送 |
