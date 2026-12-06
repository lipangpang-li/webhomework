#!/usr/bin/env bash
# 将整个 web_code 实训作品集推送到 GitHub Pages 所用仓库。
# 使用前：填写下面的 USERNAME 和 REPO，并完成 GitHub 身份验证。

set -e

# ====== 部署配置（执行前必须修改） ======
USERNAME="your-username"
REPO="web-design-training"
BRANCH="main"
COMMIT_MSG="feat: upload web training portfolio"

# 无论从哪里执行，都切换到脚本所在目录的上一级，即 web_code 根目录。
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "$PROJECT_ROOT"

if [ "$USERNAME" = "your-username" ] || [ -z "$USERNAME" ]; then
    echo "错误：请先在 deploy.sh 中将 USERNAME 改为真实 GitHub 用户名。"
    exit 1
fi

if [ -z "$REPO" ]; then
    echo "错误：REPO 不能为空，请填写真实 GitHub 仓库名。"
    exit 1
fi

if ! command -v git >/dev/null 2>&1; then
    echo "错误：未找到 Git，请先安装并配置 Git。"
    exit 1
fi

if [ ! -f "index.html" ] || [ ! -f "training10_web_upload_test/community.html" ]; then
    echo "错误：未找到完整项目文件，当前目录应为 web_code 根目录：$PROJECT_ROOT"
    exit 1
fi

echo ">>> 部署根目录：$PROJECT_ROOT"

echo ">>> 1) 初始化 Git 仓库并设置分支"
if [ ! -d ".git" ]; then
    git init
else
    echo "    已存在 .git 目录，跳过 init"
fi
git branch -M "$BRANCH"

echo ">>> 2) 添加全部实训文件并提交"
git add .
if git diff --cached --quiet; then
    echo "    没有需要提交的新内容"
else
    git commit -m "$COMMIT_MSG"
fi

echo ">>> 3) 配置 origin 远程仓库"
REMOTE_URL="https://github.com/${USERNAME}/${REPO}.git"
if git remote | grep -q '^origin$'; then
    git remote set-url origin "$REMOTE_URL"
else
    git remote add origin "$REMOTE_URL"
fi

echo ">>> 4) 推送到 ${BRANCH} 分支"
git push -u origin "$BRANCH"

echo ""
echo "============================================================"
echo "推送完成，请在 GitHub 仓库 Settings -> Pages 中确认："
echo "  Source: Deploy from a branch"
echo "  Branch: ${BRANCH} / (root)"
echo ""
echo "等待 Actions 部署成功后访问："
echo "  实训总览：https://${USERNAME}.github.io/${REPO}/"
echo "  实训 10：https://${USERNAME}.github.io/${REPO}/training10_web_upload_test/community.html"
echo "============================================================"
