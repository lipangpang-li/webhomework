/* ============================================
   社区平台 · 脚本（localStorage 持久化）
   模块：用户管理 / 消息发布 / 消息互动 / 社交关系
   ============================================ */

// ====== 工具：localStorage 包装 ======
const Store = {
    get(key, fallback) {
        try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
        catch { return fallback; }
    },
    set(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

// ====== 全局状态 ======
let currentUser = null;        // 当前登录用户
let users = Store.get('community_users', []);           // 所有用户
let posts = Store.get('community_posts', []);           // 所有动态
let messages = Store.get('community_messages', []);     // 私信列表
const AVATAR = id => `https://picsum.photos/id/${id}/120/120`;

// ====== 初始化种子数据（仅在空时填充） ======
(function seed() {
    if (users.length === 0) {
        users = [
            { username: 'alice',  password: '123', bio: '前端工程师 / 摄影爱好者', avatar: AVATAR(64) },
            { username: 'bob',    password: '123', bio: '全栈开发 · 撸猫达人',   avatar: AVATAR(91) },
            { username: 'carol',  password: '123', bio: 'UI 设计师 / 旅行者',     avatar: AVATAR(26) },
            { username: 'david',  password: '123', bio: '产品经理 · 读书博主',   avatar: AVATAR(33) }
        ];
        Store.set('community_users', users);
    }
    if (posts.length === 0) {
        posts = [
            { id: 1, author: 'alice', text: '今天去爬了香山，风景太美了！#旅行#摄影', tags: ['旅行', '摄影'],
              likes: ['bob', 'carol'], time: Date.now() - 3600_000, comments: [
                  { author: 'bob', text: '下次带我一个！', time: Date.now() - 3500_000 }
              ] },
            { id: 2, author: 'carol', text: '刚完成的 UI 作品集，求点评。#设计#UI', tags: ['设计', 'UI'],
              likes: ['alice', 'david'], time: Date.now() - 7200_000, comments: [] },
            { id: 3, author: 'bob', text: '撸猫日记：今天主子终于让我摸了。#日常#猫', tags: ['日常', '猫'],
              likes: ['carol'], time: Date.now() - 10_800_000, comments: [
                  { author: 'carol', text: '羡慕！', time: Date.now() - 10_700_000 }
              ] },
            { id: 4, author: 'david', text: '《代码大全》读后感：软件工程的精髓是沟通。#读书#工程',
              tags: ['读书', '工程'], likes: ['alice'], time: Date.now() - 86_400_000, comments: [] }
        ];
        Store.set('community_posts', posts);
    }
})();

// ====== 工具函数 ======
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return document.querySelectorAll(sel); }

function showToast(msg, type = 'primary') {
    const el = $('#appToast');
    el.className = `toast align-items-center text-white bg-${type} border-0`;
    $('#toastMsg').textContent = msg;
    new bootstrap.Toast(el, { delay: 2000 }).show();
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

function timeAgo(ts) {
    const diff = Date.now() - ts;
    const m = Math.floor(diff / 60_000);
    if (m < 1) return '刚刚';
    if (m < 60) return `${m} 分钟前`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} 小时前`;
    return `${Math.floor(h / 24)} 天前`;
}

function userByName(name) { return users.find(u => u.username === name); }

// ====== 渲染：动态流 ======
function renderFeed() {
    const box = $('#feedList');
    if (posts.length === 0) {
        box.innerHTML = '<div class="text-muted text-center py-5">还没有动态，快来发布第一条吧～</div>';
        return;
    }
    const sorted = [...posts].sort((a, b) => b.time - a.time);
    box.innerHTML = sorted.map(p => postCardHtml(p)).join('');
}

function postCardHtml(p) {
    const u = userByName(p.author);
    const liked = currentUser && p.likes.includes(currentUser.username);
    const tagHtml = (p.tags || []).map(t => `<a class="post-tag" href="#">#${escapeHtml(t)}</a>`).join('');
    const commentHtml = (p.comments || []).map(c => `
        <div class="comment-item">
            <span class="comment-author">@${escapeHtml(c.author)}</span>：${escapeHtml(c.text)}
            <span class="text-muted small ms-1">${timeAgo(c.time)}</span>
        </div>
    `).join('');
    return `
    <div class="card post-card">
        <div class="card-body">
            <div class="d-flex align-items-center mb-2">
                <img class="post-avatar me-2" src="${u?.avatar || AVATAR(8)}" alt="">
                <div class="flex-grow-1">
                    <div class="fw-semibold">@${escapeHtml(p.author)}</div>
                    <small class="text-muted">${timeAgo(p.time)}</small>
                </div>
                <button class="btn btn-sm btn-link text-muted" onclick="openPostDetail(${p.id})">查看详情</button>
            </div>
            <p class="mb-2" style="white-space: pre-wrap;">${escapeHtml(p.text)}</p>
            <div class="mb-2">${tagHtml}</div>
            <div class="d-flex gap-1 border-top pt-2">
                <button class="action-btn ${liked ? 'liked' : ''}" onclick="toggleLike(${p.id})">
                    <i class="bi bi-heart${liked ? '-fill' : ''}"></i>${p.likes.length}
                </button>
                <button class="action-btn" onclick="toggleCommentBox(${p.id})">
                    <i class="bi bi-chat"></i>${(p.comments || []).length}
                </button>
                <button class="action-btn" onclick="sharePost(${p.id})">
                    <i class="bi bi-share"></i>分享
                </button>
            </div>
            <div id="commentBox-${p.id}" class="mt-2 d-none">
                <div class="comment-list mb-2">${commentHtml || '<small class="text-muted">还没有评论</small>'}</div>
                <div class="input-group input-group-sm">
                    <input class="form-control" placeholder="写下你的评论…" id="commentInput-${p.id}">
                    <button class="btn btn-primary" onclick="submitComment(${p.id})">发送</button>
                </div>
            </div>
        </div>
    </div>`;
}

// ====== 渲染：话题 ======
function renderTopics() {
    const map = new Map();
    posts.forEach(p => (p.tags || []).forEach(t => {
        map.set(t, (map.get(t) || 0) + 1);
    }));
    const list = [...map.entries()].sort((a, b) => b[1] - a[1]);
    if (list.length === 0) {
        $('#topicList').innerHTML = '<div class="col-12 text-muted text-center py-5">还没有话题</div>';
        return;
    }
    const colors = ['#fef3c7', '#dbeafe', '#fce7f3', '#d1fae5', '#fed7aa', '#e9d5ff'];
    $('#topicList').innerHTML = list.map(([name, count], i) => `
        <div class="col-6 col-md-4">
            <div class="card topic-card p-3" style="background: ${colors[i % colors.length]};">
                <div class="topic-name">#${escapeHtml(name)}</div>
                <div class="topic-count">${count} 条动态</div>
            </div>
        </div>
    `).join('');
}

// ====== 渲染：好友 ======
function renderFriends() {
    if (!currentUser) return;
    // 简单起见：列出所有用户，关注按钮
    const list = users.filter(u => u.username !== currentUser.username);
    $('#friendList').innerHTML = list.map(u => `
        <div class="card friend-card p-3 mb-2 d-flex flex-row align-items-center">
            <img src="${u.avatar}" alt="">
            <div class="flex-grow-1 ms-3">
                <div class="fw-semibold">@${escapeHtml(u.username)}</div>
                <small class="text-muted">${escapeHtml(u.bio || '这个人很懒，什么都没留下')}</small>
            </div>
            <button class="btn btn-sm btn-primary" onclick="addFriend('${u.username}')">
                <i class="bi bi-person-plus"></i> 关注
            </button>
        </div>
    `).join('') || '<div class="text-muted text-center py-5">暂无其他用户</div>';
}

// ====== 渲染：推荐用户 ======
function renderSuggest() {
    if (users.length === 0) {
        $('#suggestList').innerHTML = '<small class="text-muted">暂无推荐</small>';
        return;
    }
    const top = users.slice(0, 5);
    $('#suggestList').innerHTML = top.map(u => `
        <div class="suggest-user">
            <img src="${u.avatar}" alt="">
            <div class="flex-grow-1">
                <div class="username">@${escapeHtml(u.username)}</div>
                <div class="bio text-truncate" style="max-width: 140px;">${escapeHtml(u.bio || '这个人很懒')}</div>
            </div>
            <button class="btn btn-sm btn-outline-primary" onclick="addFriend('${u.username}')">+</button>
        </div>
    `).join('');
}

// ====== 渲染：私信 ======
function renderMessages() {
    if (!currentUser) return;
    const mine = messages.filter(m =>
        m.from === currentUser.username || m.to === currentUser.username
    ).sort((a, b) => b.time - a.time);
    if (mine.length === 0) {
        $('#messageList').innerHTML = '<p class="text-muted text-center my-5">暂无消息</p>';
        return;
    }
    $('#messageList').innerHTML = mine.map(m => {
        const u = userByName(m.from === currentUser.username ? m.to : m.from);
        return `
        <div class="message-item d-flex align-items-center">
            <img src="${u?.avatar || AVATAR(8)}" class="rounded-circle me-2" width="40" height="40" style="object-fit:cover;">
            <div class="flex-grow-1">
                <div class="from-name">@${escapeHtml(m.from === currentUser.username ? m.to : m.from)}</div>
                <div class="preview text-truncate">${escapeHtml(m.text)}</div>
            </div>
            <small class="text-muted">${timeAgo(m.time)}</small>
        </div>`;
    }).join('');
}

// ====== 渲染：我的资料 ======
function renderProfile() {
    if (!currentUser) return;
    const my = posts.filter(p => p.author === currentUser.username);
    $('#profileBox').innerHTML = `
        <div class="text-center mb-3">
            <img src="${currentUser.avatar}" class="rounded-circle mb-2" width="100" height="100" style="object-fit:cover;">
            <h5>@${escapeHtml(currentUser.username)}</h5>
            <p class="text-muted mb-0">${escapeHtml(currentUser.bio || '这个人很懒')}</p>
        </div>
        <div class="row text-center border-top pt-3">
            <div class="col"><strong>${my.length}</strong><br><small class="text-muted">动态</small></div>
            <div class="col"><strong>${my.reduce((s, p) => s + p.likes.length, 0)}</strong><br><small class="text-muted">获赞</small></div>
            <div class="col"><strong>${users.length - 1}</strong><br><small class="text-muted">好友</small></div>
        </div>
        <hr>
        <h6>我的动态</h6>
        ${my.length === 0 ? '<p class="text-muted">还没有发布过动态</p>' :
            my.map(p => `<div class="border-bottom py-2"><small class="text-muted">${timeAgo(p.time)}</small><div>${escapeHtml(p.text)}</div></div>`).join('')}
    `;
}

// ====== 更新顶部用户区 ======
function updateNavUser() {
    const area = $('#navUserArea');
    if (currentUser) {
        area.innerHTML = `
            <div class="dropdown">
                <a class="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
                   data-bs-toggle="dropdown" href="#">
                    <img src="${currentUser.avatar}" class="rounded-circle me-2" width="32" height="32" style="object-fit:cover;">
                    <span class="d-none d-md-inline">@${escapeHtml(currentUser.username)}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                    <li><a class="dropdown-item" href="#" onclick="switchTab('profile')">个人资料</a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item text-danger" href="#" onclick="logout()">退出登录</a></li>
                </ul>
            </div>
        `;
        $('#meCard').innerHTML = `
            <img src="${currentUser.avatar}" class="rounded-circle mb-2" width="80" height="80" style="object-fit:cover;">
            <h6 class="mb-0">@${escapeHtml(currentUser.username)}</h6>
            <small class="text-muted">${escapeHtml(currentUser.bio || '这个人很懒')}</small>
        `;
        $('#publishBox').classList.remove('d-none');
    } else {
        area.innerHTML = `
            <button class="btn btn-outline-light btn-sm me-2" data-bs-toggle="modal" data-bs-target="#loginModal">登录</button>
            <button class="btn btn-light btn-sm" data-bs-toggle="modal" data-bs-target="#registerModal">注册</button>
        `;
        $('#meCard').innerHTML = `
            <img src="${AVATAR(8)}" class="rounded-circle mb-2" width="80" height="80" style="object-fit:cover;">
            <h6 class="mb-0">未登录</h6>
            <small class="text-muted">请先登录以使用完整功能</small>
        `;
        $('#publishBox').classList.add('d-none');
    }
}

// ====== Tab 切换 ======
function switchTab(name) {
    const navMain = $('#navMain');
    if (navMain.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navMain).hide();
    }
    $$('.sidebar-menu .list-group-item').forEach(a => {
        a.classList.toggle('active', a.dataset.tab === name);
    });
    $$('.navbar .nav-link[data-tab]').forEach(a => {
        a.classList.toggle('active', a.dataset.tab === name);
    });
    $$('.tab-pane-content').forEach(d => d.classList.add('d-none'));
    const target = $(`#tab-${name}`);
    if (target) target.classList.remove('d-none');
    $('#publishBox').classList.toggle('d-none', !currentUser || name !== 'feed');
    if (name === 'friends') renderFriends();
    if (name === 'messages') renderMessages();
    if (name === 'profile') renderProfile();
    if (name === 'feed') renderFeed();
    if (name === 'explore') renderTopics();
}

// ====== 行为：登录 ======
$('#loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    form.classList.add('was-validated');
    const username = $('#loginUsername').value.trim();
    const password = $('#loginPassword').value;
    const u = userByName(username);
    if (!u || u.password !== password) {
        $('#loginError').textContent = '用户名或密码错误';
        $('#loginError').classList.remove('d-none');
        return;
    }
    currentUser = u;
    Store.set('community_current', username);
    bootstrap.Modal.getInstance($('#loginModal')).hide();
    form.classList.remove('was-validated');
    $('#loginError').classList.add('d-none');
    $('#loginUsername').value = '';
    $('#loginPassword').value = '';
    showToast(`欢迎回来，@${u.username}`, 'success');
    updateNavUser();
    switchTab('feed');
});

// ====== 行为：注册 ======
$('#registerForm').addEventListener('submit', e => {
    e.preventDefault();
    const form = e.target;
    form.classList.add('was-validated');
    const username = $('#regUsername').value.trim();
    const password = $('#regPassword').value;
    const bio = $('#regBio').value.trim();
    if (!username || !password) return;
    if (userByName(username)) {
        $('#regError').textContent = '用户名已存在';
        $('#regError').classList.remove('d-none');
        return;
    }
    const newUser = { username, password, bio, avatar: AVATAR(Math.floor(Math.random() * 100) + 1) };
    users.push(newUser);
    Store.set('community_users', users);
    currentUser = newUser;
    Store.set('community_current', username);
    bootstrap.Modal.getInstance($('#registerModal')).hide();
    form.classList.remove('was-validated');
    form.reset();
    $('#regError').classList.add('d-none');
    showToast(`注册成功，欢迎 @${username}！`, 'success');
    updateNavUser();
    renderSuggest();
    switchTab('feed');
});

// ====== 行为：退出 ======
function logout() {
    currentUser = null;
    Store.set('community_current', null);
    updateNavUser();
    switchTab('feed');
    showToast('已退出登录', 'secondary');
}

// ====== 行为：发布动态 ======
$('#postBtn').addEventListener('click', () => {
    if (!currentUser) return showToast('请先登录', 'warning');
    const bodyText = $('#postText').value.trim();
    const tagsRaw = $('#postTags').value.trim();
    const text = bodyText || tagsRaw;
    if (!text) return showToast('请先填写动态正文', 'warning');
    const tags = tagsRaw ? tagsRaw.split(/[,，]/).map(s => s.trim()).filter(Boolean) : [];
    const post = {
        id: Date.now(),
        author: currentUser.username,
        text, tags, likes: [], comments: [],
        time: Date.now()
    };
    posts.unshift(post);
    Store.set('community_posts', posts);
    $('#postText').value = '';
    $('#postTags').value = '';
    showToast('发布成功', 'success');
    switchTab('feed');
});

// ====== 行为：点赞 ======
function toggleLike(id) {
    if (!currentUser) return showToast('请先登录', 'warning');
    const p = posts.find(x => x.id === id);
    if (!p) return;
    const me = currentUser.username;
    const idx = p.likes.indexOf(me);
    if (idx === -1) p.likes.push(me);
    else p.likes.splice(idx, 1);
    Store.set('community_posts', posts);
    renderFeed();
}

// ====== 行为：评论 ======
function toggleCommentBox(id) {
    if (!currentUser) return showToast('请先登录', 'warning');
    const box = $(`#commentBox-${id}`);
    box.classList.toggle('d-none');
    if (!box.classList.contains('d-none')) {
        $(`#commentInput-${id}`).focus();
    }
}
function submitComment(id) {
    if (!currentUser) return showToast('请先登录', 'warning');
    const input = $(`#commentInput-${id}`);
    const text = input.value.trim();
    if (!text) return;
    const p = posts.find(x => x.id === id);
    if (!p) return;
    p.comments = p.comments || [];
    p.comments.push({ author: currentUser.username, text, time: Date.now() });
    Store.set('community_posts', posts);
    input.value = '';
    renderFeed();
    // 自动展开新评论
    const box = $(`#commentBox-${id}`);
    if (box) box.classList.remove('d-none');
}

// ====== 行为：分享 ======
function sharePost(id) {
    const p = posts.find(x => x.id === id);
    if (!p) return;
    // 模拟"私信给好友"功能
    if (!currentUser) return showToast('请先登录', 'warning');
    const target = prompt('私信给谁？输入对方用户名：');
    if (!target || target === currentUser.username) return;
    if (!userByName(target)) return showToast('用户不存在', 'danger');
    messages.push({ from: currentUser.username, to: target, text: `分享了动态：${p.text.slice(0, 30)}…`, time: Date.now() });
    Store.set('community_messages', messages);
    showToast(`已发送给 @${target}`, 'success');
}

// ====== 行为：关注（好友） ======
function addFriend(name) {
    if (!currentUser) return showToast('请先登录', 'warning');
    if (name === currentUser.username) return;
    if (!userByName(name)) return;
    // 简单地给该用户"发一条欢迎私信"
    messages.push({ from: 'system', to: currentUser.username, text: `你已关注 @${name}`, time: Date.now() });
    Store.set('community_messages', messages);
    showToast(`已关注 @${name}`, 'success');
}

// ====== 行为：动态详情 ======
function openPostDetail(id) {
    const p = posts.find(x => x.id === id);
    if (!p) return;
    const u = userByName(p.author);
    $('#postDetailBody').innerHTML = `
        <div class="d-flex align-items-center mb-3">
            <img class="post-avatar me-2" src="${u?.avatar || AVATAR(8)}" alt="">
            <div>
                <div class="fw-semibold">@${escapeHtml(p.author)}</div>
                <small class="text-muted">${new Date(p.time).toLocaleString('zh-CN')}</small>
            </div>
        </div>
        <p style="white-space: pre-wrap;">${escapeHtml(p.text)}</p>
        <div class="mb-3">${(p.tags || []).map(t => `<a class="post-tag" href="#">#${escapeHtml(t)}</a>`).join('')}</div>
        <div class="d-flex gap-3 mb-3">
            <span><i class="bi bi-heart-fill text-danger"></i> ${p.likes.length} 赞</span>
            <span><i class="bi bi-chat"></i> ${(p.comments || []).length} 评论</span>
        </div>
        <h6>评论</h6>
        <div class="comment-list">
            ${(p.comments || []).map(c => `
                <div class="comment-item">
                    <span class="comment-author">@${escapeHtml(c.author)}</span>：${escapeHtml(c.text)}
                    <span class="text-muted small ms-1">${new Date(c.time).toLocaleString('zh-CN')}</span>
                </div>
            `).join('') || '<small class="text-muted">还没有评论</small>'}
        </div>
    `;
    new bootstrap.Modal($('#postDetailModal')).show();
}

// ====== 行为：搜索 ======
$('#searchInput').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) return renderFeed();
    const filtered = posts.filter(p =>
        p.text.toLowerCase().includes(q) ||
        (p.tags || []).some(t => t.toLowerCase().includes(q)) ||
        p.author.toLowerCase().includes(q)
    );
    const box = $('#feedList');
    box.innerHTML = filtered.length === 0
        ? '<div class="text-muted text-center py-5">没有匹配的结果</div>'
        : filtered.map(p => postCardHtml(p)).join('');
});

// ====== 绑定侧边栏 / 导航 Tab ======
$$('[data-tab]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    switchTab(el.dataset.tab);
}));

// ====== 启动 ======
(function init() {
    const saved = Store.get('community_current', null);
    if (saved && userByName(saved)) {
        currentUser = userByName(saved);
    }
    updateNavUser();
    renderFeed();
    renderTopics();
    renderSuggest();
    switchTab('feed');
})();
