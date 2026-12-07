# 《网页设计》形考任务——实训 11 制作个人网站

| 项目         | 内容                                                         |
| ------------ | ------------------------------------------------------------ |
| 实训名称     | 实训 11 制作个人网站                                         |
| 网站主题     | 李淏的个人网站，展示个人资料、技能、课程作品、相册和联系方式 |
| 实训 11 页面 | `training11_personal/login.html`、`profile.html`、`slideshow.html` |
| 使用技术     | HTML5、CSS3、JavaScript、Bootstrap 5、localStorage、sessionStorage |
| 托管平台     | GitHub Pages                                                 |
| 实训内容     | 做好需求分析，明确网站设计整体流程，完成登录注册、个人展示、项目详情、相册灯箱、留言和轮播功能，并进行测试与发布准备。 |
| 实训要求     | 参考综合案例，运用 HTML5、CSS 和 JavaScript 完成个人网站制作，保证页面、功能、文件路径和报告内容一致。 |

## 实训数据记录

### 步骤（1）：准备工作与需求分析

网站面向教师、同学和访客，主要用于展示个人信息和课程作品。

| 需求类别 | 具体内容                                         |
| -------- | ------------------------------------------------ |
| 用户管理 | 注册、重复用户检查、登录校验、记住登录和退出     |
| 个人资料 | 姓名、头像、所在地、邮箱、职业方向和兴趣         |
| 技能展示 | HTML/CSS、JavaScript、Bootstrap 等技能及熟练度   |
| 作品展示 | 三个真实课程项目，提供详情弹窗和访问地址         |
| 相册展示 | 八张图片，点击后通过 Modal 查看大图              |
| 联系功能 | 必填与邮箱格式校验，有效留言保存到当前浏览器     |
| 轮播功能 | 个人主页轮播和独立轮播页，支持手动控制与悬停暂停 |
| 辅助功能 | 返回实训总览、页内导航、回到顶部和响应式布局     |

已准备的文件包括登录页、个人主页、独立轮播页、CSS、JavaScript、头像和实际运行截图。开发时统一使用相对路径，避免引用其他电脑上的绝对路径。

### 步骤（2）：整体设计与功能制作

网站按照“需求分析 → 信息架构 → 页面设计 → 功能实现 → 本地测试 → 部署维护”的流程制作。

```text
web_code/index.html
└── training11_personal/login.html
    └── profile.html
        ├── slideshow.html
        ├── 项目详情 Modal → 对应项目页面
        └── 关于我 / 技能 / 相册 / 联系等页内锚点
```

| 模块           | 实现结果                                                     |
| -------------- | ------------------------------------------------------------ |
| 用户注册与登录 | 预置 `admin / 123`，支持注册、错误提示、密码显示、记住登录和退出 |
| 个人主页       | Bootstrap 导航、轮播、个人资料、技能卡片和进度条             |
| 项目展示       | 三个项目共用一个详情 Modal，显示真实介绍、技术和项目链接     |
| 相册           | 八张图片，点击打开对应大图，支持 Esc 关闭                    |
| 联系表单       | 校验姓名、邮箱和留言，有效数据写入 `personalMessages`        |
| 独立轮播图     | 自动播放、上一张、下一张、指示器和悬停暂停                   |
| 响应式与导航   | Bootstrap 栅格、折叠导航、返回总览和回到顶部                 |

在大模型辅助实现过程中，分别围绕用户管理、个人介绍、项目详情、轮播和表单提出需求。模型提供页面骨架和交互思路后，人工补充真实项目地址、数据属性、输入校验、本地存储边界和统一导航，并完成浏览器验证。

### 步骤（3）：文件结构与核心实现

| 文件                           | 作用                                               |
| ------------------------------ | -------------------------------------------------- |
| login.html                     | 用户注册、登录、密码显示切换和登录状态保持         |
| profile.html                   | 个人主页，包含轮播、关于我、技能、相册、项目和联系 |
| style.css                      | 登录页与个人主页的自定义样式和响应式规则           |
| photo.jpg                      | 个人头像                                           |
| slideshow.html                 | 独立轮播图页面                                     |
| slideshow.css                  | 独立轮播图样式                                     |
| slideshow.js                   | 自动播放、手动切换、指示器和悬停暂停逻辑           |
| screenshots/login.jpg          | 登录注册页实际运行截图                             |
| screenshots/profile.jpg        | 个人主页顶部实际运行截图                           |
| screenshots/project-detail.jpg | 项目详情弹窗实际运行截图                           |
| screenshots/contact.jpg        | 留言本地保存成功截图                               |
| screenshots/slideshow.jpg      | 独立轮播图实际运行截图                             |
| personal_trainin11.md          | 实验报告 Markdown 源稿                             |

登录成功后，根据“记住登录状态”选择存储位置：

```js
if (document.getElementById('remember').checked) {
    localStorage.setItem('loginUser', name);
    sessionStorage.removeItem('loginUser');
} else {
    sessionStorage.setItem('loginUser', name);
    localStorage.removeItem('loginUser');
}
window.location.href = 'profile.html';
```

项目详情按钮通过 `data-*` 属性提供真实内容，共用的 Modal 根据当前按钮更新标题、介绍、技术和访问地址：

```js
document.querySelectorAll('.project-detail').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('projectModalTitle').textContent = button.dataset.title;
        document.getElementById('projectModalDescription').textContent = button.dataset.description;
        document.getElementById('projectModalTech').textContent = button.dataset.tech;
        document.getElementById('projectModalLink').href = button.dataset.link;
    });
});
```

### 步骤（4）：本地运行与功能测试

在 `web_code` 根目录启动静态 HTTP 服务，通过浏览器执行真实点击、输入、页面跳转和刷新操作。

| 测试项目        | 操作与预期                                                   | 实际结果     |
| --------------- | ------------------------------------------------------------ | ------------ |
| 用户注册        | 注册 `student2026`，两次密码不一致时拦截，正确填写后注册成功 | 通过         |
| 登录校验        | 错误密码提示；正确密码进入个人主页并显示用户名               | 通过         |
| 预置账号        | 使用 `admin / 123` 登录成功                                  | 通过         |
| 退出登录        | 清除登录状态并返回登录页                                     | 通过         |
| 项目详情        | 显示真实项目介绍、技术栈和有效访问地址                       | 通过         |
| 相册灯箱        | 点击图片打开对应大图，Esc 可关闭                             | 通过         |
| 留言校验        | 空表单显示姓名、邮箱和留言错误提示                           | 通过         |
| 留言保存        | 有效留言显示本地保存成功，数据写入 localStorage              | 通过         |
| 独立轮播        | 上一张、下一张可切换图片与说明文字                           | 通过         |
| JavaScript 语法 | 外部脚本及三个 HTML 的内联脚本语法检查                       | 通过         |
| 控制台          | 核心操作过程无阻断性 JavaScript 错误                         | 通过         |
| 响应式布局      | 已使用 Bootstrap 栅格、折叠导航和媒体查询                    | 代码检查通过 |

以下截图均来自当前版本在本地 HTTP 服务中的实际运行结果。

**图 1：用户登录与注册页面**

![用户登录与注册页面](screenshots/login.jpg)

**图 2：个人主页顶部导航与轮播区域**

![个人主页顶部](screenshots/profile.jpg)

**图 3：项目详情弹窗**

![项目详情弹窗](screenshots/project-detail.jpg)

**图 4：联系表单留言保存成功**

![联系表单留言保存成功](screenshots/contact.jpg)

**图 5：独立轮播图手动切换结果**

![独立轮播图](screenshots/slideshow.jpg)

### 步骤（5）：Git 提交与设置托管服务

部署时上传整个 `web_code` 根目录，不能只上传 `training11_personal`，否则实训总览和部分作品链接会失效。实际仓库为 `https://github.com/lipangpang-li/webhomework.git`，分支为 `main`。提交和推送的完整命令如下：

```bash
git --version
git remote -v
git status
git add training10_web_upload_test training11_personal training12_ai_personal
git commit -m "docs: add Git deployment and browser test evidence"
git push origin main
```

`git add` 用于暂存报告和测试证据，`git commit` 用于生成本地提交，`git push` 用于更新远程分支。本次未为报告单独创建新提交，而是通过 `git show / log / ls-remote` 核验现有提交 `e4a2631`，真实终端记录如下：

**图 6：现有提交的 Commit、CommitDate 和提交说明**

![Git 提交记录](screenshots/git-commands.png)

GitHub Pages 的实际配置与部署结果如下：

| 配置项           | 实际设置或结果                                            |
| ---------------- | --------------------------------------------------------- |
| Source           | Deploy from a branch                                      |
| Branch           | `main`                                                    |
| 目录             | `/ (root)`                                                |
| 实际部署状态     | `pages-build-deployment #5` 显示 `completed successfully` |
| 对应提交         | `e4a2631 Restore training12 overview links`               |
| 实际部署完成时间 | 2026-12-06 21:00（UTC+8，工作流耗时 44 秒）               |

**图 7：Settings → Pages 实际配置和网站地址**

![GitHub Pages 配置](screenshots/github-pages-settings.jpg)

**图 8：Actions 部署成功记录**

![GitHub Actions 部署成功](screenshots/github-actions-success.jpg)

### 步骤（6）：访问网站与部署后测试

部署成功后，通过真实地址访问总览和实训 11：

```text
实际总览地址：https://lipangpang-li.github.io/webhomework/
实训 11 登录页：https://lipangpang-li.github.io/webhomework/training11_personal/login.html
实训 11 个人主页：https://lipangpang-li.github.io/webhomework/training11_personal/profile.html
实训 11 轮播页：https://lipangpang-li.github.io/webhomework/training11_personal/slideshow.html
```

测试日期为 2026-12-06，浏览器版本为 Chrome 158.0.8127.90、Edge 158.0.4370.61、Firefox 146.0.1。

| 测试项           | 预期结果                        | 实际结果                                          |
| ---------------- | ------------------------------- | ------------------------------------------------- |
| 实训 11 直接访问 | 登录页和个人主页正常加载        | 通过，三种浏览器均打开登录页并显示登录表单        |
| Chrome 登录      | 使用 `admin / 123` 进入个人主页 | 通过，地址跳转为 `profile.html`，主页正常显示     |
| Edge 登录        | 使用 `admin / 123` 进入个人主页 | 通过，主页显示“欢迎，admin”、导航、轮播和个人资料 |
| Firefox 登录     | 使用 `admin / 123` 进入个人主页 | 通过，地址跳转为 `profile.html`，主页正常显示     |
| 返回总览         | 链接指向根目录 `index.html`     | 通过，浏览器读取到正确链接目标                    |
| 项目、相册和留言 | 弹窗、灯箱、校验和本地保存正常  | 本地已测试通过，本轮线上未逐项复测                |
| 资源与控制台     | 无 JavaScript 报错和资源 404    |                                                   |

**图 9：Chrome 中登录成功后的个人主页**

![Chrome 中的个人主页](screenshots/chrome-test.jpg)

**图 10：Edge 中登录成功后的个人主页**

![Edge 中的个人主页](screenshots/edge-test.png)

**图 11：Firefox 中登录成功后的个人主页**

![Firefox 中的个人主页](screenshots/firefox-test.png)

后续维护时，应检查 Bootstrap、头像和相册图片等网络资源；新增作品或修改个人信息后，同步更新页面、报告和截图。

## 实验总结

1. **完整流程比页面堆积更重要**：本次实训以“登录注册—个人展示—作品访问—联系反馈”为主线，将多个页面和交互整合为统一的个人网站。
2. **真实内容需要人工核对**：项目详情、文件路径、个人信息和功能数量必须与当前代码一致，不能只完成按钮外观或沿用占位链接。
3. **本地存储具有明确边界**：localStorage 和 sessionStorage 适合静态功能演示，但不能替代真实后端，不同浏览器和设备之间不会自动同步数据。
4. **本地通过不等于部署完成**：本次已完成真实 GitHub Pages 发布和三种桌面浏览器登录验证，但全部交互及线上控制台仍需在后续维护中持续复测。

实训成绩：　　　　　　指导教师签名：　　　　　　实训日期：