// Task 5 — Blogging Platform JS
// Uses localStorage as "database" for persistent post storage

const STORAGE_KEY = 'inkwell_posts';
let posts = loadPosts();
let activeTag = 'all';
let deleteTarget = null;

// ─── DEFAULT SAMPLE POSTS ───────────────────────────────────────
const samplePosts = [
  {
    id: Date.now() - 3000,
    title: 'The Art of Mindful Mornings',
    author: 'Priya R.',
    category: 'life',
    status: 'published',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    content: 'There is something magical about the first hour of the day. Before the notifications pour in, before the world demands your attention — there exists a pocket of pure potential.\n\nI started my morning routine three months ago with just five minutes of silence. Now it has blossomed into an hour-long ritual of journaling, stretching, and slow coffee. The results have been transformative.',
    date: new Date(Date.now() - 86400000 * 2).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})
  },
  {
    id: Date.now() - 2000,
    title: 'Building with CSS Grid in 2025',
    author: 'Dev Nair',
    category: 'tech',
    status: 'published',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80',
    content: 'CSS Grid has matured beautifully. In 2025 we have subgrid support across all major browsers, container queries are mainstream, and has-selector opens up possibilities we only dreamed of.\n\nIn this post I will walk through building a complex responsive layout that would have required JavaScript just three years ago — now it is pure CSS.Building with CSS Grid in 2025 has moved beyond basic row and column definitions to a sophisticated system that emphasizes modularity, performance, and deep layout inheritance. As of 2025, CSS Grid is considered a complete layout solution capable of replacing nearly all legacy methods and even many Flexbox use cases for complex UIs.',
    date: new Date(Date.now() - 86400000).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})
  },
  {
    id: Date.now() - 1000,
    title: 'Hidden Beaches of Kerala',
    author: 'Anjali K.',
    category: 'travel',
    status: 'draft',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    content: 'Beyond Kovalam and Varkala lie stretches of untouched coastline known only to locals. Last monsoon, I drove down a mud road lined with coconut palms to find a beach with just one fishing boat and infinite sky.\n\nThese are the places that remind you why you travel.',
    date: new Date().toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})
  }
];

function loadPosts() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch { return []; }
  }
  return null;
}

function savePosts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

// Init: seed sample posts if empty
if (!posts || posts.length === 0) {
  posts = samplePosts;
  savePosts();
}

// ─── VIEW SWITCHING ─────────────────────────────────────────────
function switchView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(view + 'View').classList.add('active');
  if (view === 'feed') renderPosts();
  if (view === 'write') {
    document.getElementById('writeHeading').textContent = 'Create New Post';
    document.getElementById('publishBtn').textContent = 'Publish Post ◈';
    document.getElementById('postForm').reset();
    document.getElementById('editIndex').value = '-1';
    document.getElementById('wordCount').textContent = '0 words';
  }
}

// ─── RENDER POSTS ───────────────────────────────────────────────
function renderPosts() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const grid = document.getElementById('postsGrid');
  const noPosts = document.getElementById('noPosts');

  let filtered = posts.filter(p => {
    const matchTag = activeTag === 'all' || p.category === activeTag;
    const matchSearch = !search ||
      p.title.toLowerCase().includes(search) ||
      p.content.toLowerCase().includes(search) ||
      p.author.toLowerCase().includes(search);
    return matchTag && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    noPosts.style.display = 'block';
    return;
  }

  noPosts.style.display = 'none';

  grid.innerHTML = filtered.map((post, i) => {
    const realIndex = posts.indexOf(post);
    const imgHtml = post.image
      ? `<div class="post-card-img"><img src="${post.image}" alt="cover" onerror="this.parentElement.innerHTML='📝'"/></div>`
      : `<div class="post-card-img">📝</div>`;

    const excerpt = post.content.replace(/\n/g, ' ').slice(0, 160) + (post.content.length > 160 ? '…' : '');

    return `
      <article class="post-card">
        ${imgHtml}
        <div class="post-card-body">
          <div class="post-meta">
            <span class="cat-badge">${capitalize(post.category)}</span>
            ${post.status === 'draft' ? '<span class="draft-badge">Draft</span>' : ''}
            <span class="post-date">${post.date}</span>
          </div>
          <h3 onclick="openPost(${realIndex})">${escapeHtml(post.title)}</h3>
          <p class="post-excerpt">${escapeHtml(excerpt)}</p>
          <p class="post-author">By <span>${escapeHtml(post.author || 'Anonymous')}</span></p>
        </div>
        <div class="card-actions">
          <button class="card-btn read"    onclick="openPost(${realIndex})">Read</button>
          <button class="card-btn"         onclick="editPost(${realIndex})">✎ Edit</button>
          <button class="card-btn del"     onclick="deletePost(${realIndex})">✕</button>
        </div>
      </article>`;
  }).join('');
}

// ─── OPEN SINGLE POST ────────────────────────────────────────────
function openPost(index) {
  const p = posts[index];
  if (!p) return;
  const imgHtml = p.image
    ? `<img class="post-full-img" src="${p.image}" alt="cover" onerror="this.style.display='none'"/>`
    : '';

  document.getElementById('postContainer').innerHTML = `
    <button class="back-btn" onclick="switchView('feed')">← Back to all posts</button>
    <div class="post-full-header">
      <div class="post-full-meta">
        <span class="cat-badge">${capitalize(p.category)}</span>
        ${p.status === 'draft' ? '<span class="draft-badge">Draft</span>' : ''}
        <span style="font-size:.8rem;color:var(--text-light)">${p.date}</span>
      </div>
      <h1 class="post-full-title">${escapeHtml(p.title)}</h1>
      <div class="post-full-meta">
        <span style="font-size:.88rem;color:var(--text-mid)">By <strong>${escapeHtml(p.author || 'Anonymous')}</strong></span>
      </div>
    </div>
    ${imgHtml}
    <div class="post-full-body">${escapeHtml(p.content)}</div>
    <div class="post-full-actions">
      <button class="btn-primary" onclick="editPost(${index})">✎ Edit Post</button>
      <button class="btn-ghost"   onclick="deletePost(${index})">Delete</button>
      <button class="btn-ghost"   onclick="switchView('feed')">← Back</button>
    </div>`;

  switchView('post');
}

// ─── FORM SUBMIT ─────────────────────────────────────────────────
document.getElementById('postForm').addEventListener('submit', function (e) {
  e.preventDefault();
  savePost('published');
});

function saveDraft() { savePost('draft'); }

function savePost(status) {
  const title   = document.getElementById('postTitle').value.trim();
  const content = document.getElementById('postContent').value.trim();
  if (!title || !content) { showToast('⚠️ Title and content are required.'); return; }

  const post = {
    id:       Date.now(),
    title,
    author:   document.getElementById('postAuthor').value.trim() || 'Anonymous',
    category: document.getElementById('postCategory').value,
    status,
    image:    document.getElementById('postImage').value.trim(),
    content,
    date:     new Date().toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})
  };

  const idx = parseInt(document.getElementById('editIndex').value);
  if (idx >= 0) {
    post.id = posts[idx].id;
    posts[idx] = post;
    showToast('✦ Post updated!');
  } else {
    posts.unshift(post);
    showToast(status === 'published' ? '✦ Post published!' : '✦ Draft saved!');
  }

  savePosts();
  switchView('feed');
}

// ─── EDIT ────────────────────────────────────────────────────────
function editPost(index) {
  const p = posts[index];
  document.getElementById('postTitle').value    = p.title;
  document.getElementById('postAuthor').value   = p.author;
  document.getElementById('postCategory').value = p.category;
  document.getElementById('postStatus').value   = p.status;
  document.getElementById('postImage').value    = p.image || '';
  document.getElementById('postContent').value  = p.content;
  document.getElementById('editIndex').value    = index;
  document.getElementById('writeHeading').textContent = 'Edit Post';
  document.getElementById('publishBtn').textContent   = 'Update Post ◈';
  updateWordCount();
  switchView('write');
}

// ─── DELETE ──────────────────────────────────────────────────────
function deletePost(index) {
  deleteTarget = index;
  document.getElementById('deleteModal').classList.add('show');
}

function confirmDelete() {
  if (deleteTarget !== null) {
    posts.splice(deleteTarget, 1);
    savePosts();
    deleteTarget = null;
    closeModal();
    switchView('feed');
    showToast('Post deleted.');
  }
}

function closeModal() {
  document.getElementById('deleteModal').classList.remove('show');
}

// ─── FILTER ──────────────────────────────────────────────────────
function filterByTag(tag, btn) {
  activeTag = tag;
  document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPosts();
}

function filterPosts() { renderPosts(); }

// ─── WORD COUNT ──────────────────────────────────────────────────
document.getElementById('postContent').addEventListener('input', updateWordCount);

function updateWordCount() {
  const text = document.getElementById('postContent').value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  document.getElementById('wordCount').textContent = `${words} word${words !== 1 ? 's' : ''}`;
}

// ─── TOAST ──────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

// ─── UTILS ──────────────────────────────────────────────────────
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Initial render
renderPosts();