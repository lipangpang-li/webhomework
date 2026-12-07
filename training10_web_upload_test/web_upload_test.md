# 《网页设计》形考任务——实训 10 HTML 网页上传和测试实训

| 项目 | 内容 |
| --- | --- |
| 实训名称 | 实训 10 HTML 网页上传和测试实训 |
| 部署对象 | 整个 `web_code` 实训作品集，根目录 `index.html` 为总览入口 |
| 实训 10 页面 | `training10_web_upload_test/community.html`，社区平台 |
| 使用技术 | HTML5、CSS3、JavaScript、Bootstrap 5、localStorage |
| 托管平台 | GitHub Pages |
| 实训内容 | 使用 Git 将完整静态网站上传到仓库，配置 GitHub Pages，等待构建部署，并在不同浏览器和设备上测试链接、图片及交互功能。 |
| 实训要求 | 具备 HTML 网页设计基础，以及基本的网页测试和维护意识。 |

> 说明：本报告依据 2026-12-06 的真实 Git 提交、GitHub Pages 部署、多浏览器操作。截图均来自实际命令窗口、GitHub 页面或线上网站。

## 实训数据记录

### 步骤（1）：准备工作

已准备的网站由根目录实训总览和实训 1—12 的项目目录组成。实训 10 社区平台包含：

- `community.html`：页面结构、导航、登录注册及各类弹窗。
- `community.css`：页面样式和响应式布局。
- `community.js`：用户、动态、评论、分享、关注、私信和本地数据逻辑。
- 根目录 `index.html`：各实训的统一访问入口。

选择 GitHub Pages 作为静态托管平台，使用 Git 管理并上传文件。上传前检查 Git 版本：

```bash
git --version
```

实际环境为 Windows，Git 工作目录为 `d:\网页设计作业\web_code\web_code`，远程仓库为 `https://github.com/lipangpang-li/webhomework.git`，当前分支为 `main`。Git 版本、远程地址和现有提交已通过只读命令核验，终端中的提交记录见下图。

**图 1：现有提交的 Commit、CommitDate 和提交说明**

![Git 提交记录](screenshots/git-commands.png)

### 步骤（2）：文件上传

必须从整个 `web_code` 根目录上传，确保根目录 `index.html`、实训 1—12 的目录及全部 HTML、CSS、JavaScript 和图片资源一并进入仓库。只上传实训 10 子目录会导致主入口和其他实训链接失效。

在已经初始化并配置远程地址的仓库中，提交和推送的完整命令如下。本次为补充文档未另行创建新提交，而是使用 `git show / log / ls-remote` 核验现有提交 `e4a2631`：

```bash
git --version
git remote -v
git status
git add training10_web_upload_test
git commit -m "docs: add Git deployment and browser test evidence"
git push origin main
```

其中 `git add` 将实训 10 的报告和真实测试截图加入暂存区，`git commit` 形成本地提交，`git push origin main` 将提交推送到远程 `main` 分支。推送成功后还需等待 Pages 部署，不能把命令执行成功直接等同于网站更新完成。

也可以先修改 `training10_web_upload_test/deploy.sh` 中的真实 GitHub 用户名和仓库名，再在根目录执行：

```bash
bash training10_web_upload_test/deploy.sh
```

脚本会自动切换到 `web_code` 根目录，再提交和推送完整项目。

**图 2：GitHub 仓库根目录文件列表**

![GitHub 仓库文件列表](screenshots/github-repository.jpg)

### 步骤（3）：设置托管服务

在 GitHub 仓库中打开 **Settings → Pages**，按以下配置保存：

| 配置项 | 设置 |
| --- | --- |
| Source | Deploy from a branch |
| Branch | `main` |
| 目录 | `/ (root)` |
| Custom domain | 没有自有域名时留空 |
| Enforce HTTPS | 使用默认 GitHub Pages 地址时按平台状态配置；自定义域名需在 DNS 生效后启用 |

**图 3：Settings → Pages 实际配置与线上地址**

![GitHub Pages 配置](screenshots/github-pages-settings.jpg)

### 步骤（4）：等待构建和部署

推送后打开仓库 **Actions** 页面，等待 GitHub Pages 部署工作流完成。若部署失败，根据工作流日志检查文件结构、分支和 Pages 配置，不把“已推送”直接记为“已部署成功”。

```text
实际部署状态：pages-build-deployment #5 completed successfully
对应提交：e4a2631 Restore training12 overview links
实际部署完成时间：2026-12-06 21:00（UTC+8，工作流耗时 44 秒）
```

**图 4：Actions 中 pages-build-deployment 部署成功**

![GitHub Actions 部署成功](screenshots/github-actions-success.jpg)

### 步骤（5）：访问网站

部署成功后，通过真实地址访问实训总览和实训 10 页面：

```text
实际总览地址：
https://lipangpang-li.github.io/webhomework/

实际实训 10 地址：
https://lipangpang-li.github.io/webhomework/training10_web_upload_test/community.html
```

检查总览的“进入实训”按钮、实训 10 的直接地址，以及“返回实训总览”链接。

**图 5：Chrome 158 中实际部署后的社区平台**

![Chrome 中部署后的社区平台](screenshots/chrome-test.jpg)

### 步骤（6）：进行测试

在真实部署地址上完成测试，并记录实际结果：

多浏览器测试日期为 2026-12-06，桌面浏览器版本为 Chrome 158.0.8127.90、Edge 158.0.4370.61、Firefox 146.0.1；以下交互结果依据本次补充的实际操作截图整理。

| 测试项 | 工具或操作 | 实测结果与证据 |
| --- | --- | --- |
| 桌面浏览器 | Chrome、Edge、Firefox | 三种浏览器均能显示导航、动态列表和推荐关注（图 5—7） |
| 登录 | 使用 alice / 123 登录；再使用错误账号或密码登录 | 错误账号或密码会显示“用户名或密码错误”；alice 登录成功并显示用户头像（图 8、9） |
| 注册 | 注册新用户；再次注册同名用户 | 新用户注册后自动登录并显示成功提示（图 10、11） |
| 发布动态 | 填写动态正文和可选标签后发布；再将正文与标签均留空后发布 | 新动态显示在列表顶部，正文与标签分别显示；空内容时提示“请先填写动态正文”（图 12、13） |
| 点赞和评论 | 点赞、取消点赞、提交评论 | 点赞后图标和数量更新（图 14）；评论提交过程未单独附图 |
| 搜索 | 输入正文、标签或作者关键词 | 输入 bob 后仅显示该作者的动态，筛选结果正确（图 15） |
| 分享、关注和私信 | 执行分享与关注，查看消息 | 关注后显示成功提示，私信页保留系统通知（图 16）|
| 资源与控制台 | 打开 F12 Console，检查脚本错误 | Console 未见 JavaScript 报错（图 17）|

**图 6：Edge 158 中的社区平台线上测试**

![Edge 中的社区平台](screenshots/edge-test.png)

**图 7：Firefox 146.0.1 中的社区平台线上测试**

![Firefox 中的社区平台](screenshots/firefox-test.png)

**图 8：错误账号或密码提示**

![错误账号或密码提示](screenshots/login-error.png)

**图 9：账号登录成功**

![账号登录成功](screenshots/login-success.png)

**图 10：注册界面**

![注册界面](screenshots/register-form.png)

**图 11：注册成功并自动登录**

![注册成功并自动登录](screenshots/register-success.png)

**图 12：动态发布成功**

![动态发布成功](screenshots/publish-success.png)

**图 13：空内容发布校验**

![空内容发布校验](screenshots/publish-empty.png)

**图 14：点赞状态与评论数量**

![点赞状态与评论数量](screenshots/like-comment.png)

**图 15：按作者搜索动态**

![按作者搜索动态](screenshots/search-success.png)

**图 16：关注成功与系统私信记录**

![关注成功](screenshots/follow-success.png)

![系统私信记录](screenshots/message-list.png)

**图 17：Console 无脚本报错**

![Console 无脚本报错](screenshots/console-test.png)

以上浏览器截图分别来自独立浏览器或独立浏览器窗口，交互截图来自实际操作。

## 实验总结

1. **完整目录是部署成功的基础**：GitHub Pages 默认读取仓库根目录的 `index.html`。本项目必须上传整个 `web_code`，才能同时保证总览、实训 10 直接地址及各实训返回链接有效。

2. **推送和部署是两个阶段**：Git 推送只代表文件进入远程仓库，还需要 Pages 配置正确并等待 Actions 部署成功，最后通过真实 URL 验证。

3. **静态网站的数据边界**：社区平台使用 `localStorage` 保存数据，数据只属于当前浏览器，不是服务器数据库，不同浏览器和设备之间不会自动共享。

4. **测试应记录真实结果**：多浏览器、多视口、链接、图片和交互测试都应保留真实结果与截图。

实训成绩：　　　　　　指导教师签名：　　　　　　实训日期：
