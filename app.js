// ===================== 마인드맵 앱 (서버 없이 동작하는 순수 클라이언트 앱) =====================

const STORAGE_KEY = 'mindmap_projects_v1';
const FOLDER_STORAGE_KEY = 'mindmap_folders_v1';
const AUTH_KEY = 'mindmap_auth_v1';
const LINE_STYLE_KEY = 'mindmap_line_style_v1'; // 마지막으로 고른 선 형태
const preferredLineStyle = () => localStorage.getItem(LINE_STYLE_KEY) || 'elbow';
const AUTH_ID = 'wkftodrls';
const AUTH_PW = 'gudrb!!';

const THEMES = [
  { id: 'sunset',   name: '선셋',     bg: '#f8f9fb', dot: '#e2e4ea', palette: ['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#9775FA', '#F783AC'] },
  { id: 'ocean',    name: '오션',     bg: '#f2f7fb', dot: '#cfe6f7', palette: ['#1C7ED6', '#15AABF', '#0CA678', '#5C7CFA', '#228BE6', '#3BC9DB', '#74C0FC'] },
  { id: 'forest',   name: '포레스트', bg: '#f3f8f3', dot: '#cdeed2', palette: ['#2F9E44', '#66A80F', '#37B24D', '#94D82D', '#0CA678', '#40C057', '#82C91E'] },
  { id: 'mono',     name: '모노톤',   bg: '#f5f5f6', dot: '#dcdde0', palette: ['#343A40', '#495057', '#868E96', '#ADB5BD', '#5C636E', '#212529', '#6C757D'] },
  { id: 'candy',    name: '캔디',     bg: '#fdf6fb', dot: '#f3d9ee', palette: ['#E64980', '#BE4BDB', '#F06595', '#CC5DE8', '#FF8787', '#FAA2C1', '#D0BFFF'] },
  { id: 'berry',    name: '베리',     bg: '#fbf5fb', dot: '#ecd9ec', palette: ['#9C36B5', '#AE3EC9', '#C2255C', '#E64980', '#862E9C', '#A61E4D', '#D6336C'] },
  { id: 'autumn',   name: '오텀',     bg: '#fff8f0', dot: '#f0ddc4', palette: ['#E8590C', '#D9480F', '#F08C00', '#E67700', '#C92A2A', '#A61E4D', '#FAB005'] },
  { id: 'mint',     name: '민트',     bg: '#f1fbf8', dot: '#cdeee2', palette: ['#0CA678', '#12B886', '#099268', '#0CA678', '#37B24D', '#2B8A3E', '#66D9C4'] },
  { id: 'sky',      name: '스카이',   bg: '#f0f8ff', dot: '#cfe6f7', palette: ['#1971C2', '#1C7ED6', '#228BE6', '#4DABF7', '#339AF0', '#15AABF', '#3BC9DB'] },
  { id: 'rose',     name: '로즈',     bg: '#fff0f3', dot: '#f8d2dc', palette: ['#E03131', '#F03E3E', '#E8590C', '#F76707', '#C2255C', '#E64980', '#FA5252'] },
  { id: 'lavender', name: '라벤더',   bg: '#f6f3fc', dot: '#ddd0f2', palette: ['#7048E8', '#7950F2', '#9775FA', '#845EF7', '#5F3DC4', '#862E9C', '#B197FC'] },
  { id: 'citrus',   name: '시트러스', bg: '#fdfbf0', dot: '#f1e9b8', palette: ['#F08C00', '#FAB005', '#E8590C', '#82C91E', '#66A80F', '#FCC419', '#94D82D'] },
  { id: 'slate',    name: '슬레이트', bg: '#f4f6f8', dot: '#d7dee5', palette: ['#495057', '#4263EB', '#1864AB', '#364FC7', '#1C7ED6', '#343A40', '#5C7CFA'] },
  { id: 'coral',    name: '코랄',     bg: '#fff5f0', dot: '#fbd9c8', palette: ['#FF6B6B', '#FF8787', '#FFA8A8', '#F08C00', '#E8590C', '#FAB005', '#F76707'] },
  { id: 'emerald',  name: '에메랄드', bg: '#eefcf3', dot: '#bfe9cf', palette: ['#087F5B', '#0B7285', '#099268', '#2B8A3E', '#066649', '#0CA678', '#12B886'] },
  { id: 'royal',    name: '로열',     bg: '#f1f0fb', dot: '#cfcbef', palette: ['#3B5BDB', '#5C7CFA', '#7048E8', '#364FC7', '#6741D9', '#1864AB', '#4263EB'] },
  { id: 'midnight', name: '미드나이트', bg: '#161a25', dot: '#262c3d', palette: ['#4DABF7', '#F783AC', '#FFD43B', '#69DB7C', '#9775FA', '#3BC9DB', '#FF8787'] },
  { id: 'charcoal', name: '차콜',     bg: '#1f2227', dot: '#2c3036', palette: ['#FFA94D', '#74C0FC', '#B197FC', '#69DB7C', '#FFD43B', '#FF8787', '#66D9C4'] },
  { id: 'noir',     name: '느와르',   bg: '#0d0d0d', dot: '#262626', palette: ['#FAB005', '#E9ECEF', '#F76707', '#FFD43B', '#ADB5BD', '#E03131', '#FFFFFF'] },
];

const ICONS = ['⭐','✅','❗','❓','🔥','💡','📌','🚀','🎯','📅','💬','📎','⚠️','❤️','👍','👎','🔑','🏆','📈','📉','🧩','🛠️','🔍','🎨','📷','💰','⏰','🌟','🚩','✏️'];

const DEFAULT_FONT = "'Segoe UI', 'Malgun Gothic', sans-serif";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDSm06kUiCfX1KDIMSLOCszp6z0Zn_XmtY",
  authDomain: "mindmap-50e9e.firebaseapp.com",
  projectId: "mindmap-50e9e",
  storageBucket: "mindmap-50e9e.firebasestorage.app",
  messagingSenderId: "743505245659",
  appId: "1:743505245659:web:37edc72064bac51edb63fe"
};

function uid() { return 'n' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }

// ===================== 영속성 =====================

function loadAllProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function saveAllProjects(map) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

function loadAllFolders() {
  try {
    const raw = localStorage.getItem(FOLDER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function saveAllFolders(map) {
  localStorage.setItem(FOLDER_STORAGE_KEY, JSON.stringify(map));
}

// 이름 속 숫자는 크기대로 정렬 (1, 2, 3 … 10, 11)
const compareNames = (a, b) => a.localeCompare(b, 'ko', { numeric: true });

function createNewProject(name) {
  const rootId = uid();
  return {
    id: uid(),
    name: name || '새 마인드맵',
    theme: 'sunset',
    lineStyle: preferredLineStyle(),
    folderId: null,
    rootId,
    updatedAt: Date.now(),
    nodes: {
      [rootId]: {
        id: rootId, parentId: null, children: [],
        text: name || '중심 주제', x: 0, y: 0,
        bg: '#4a63e7', borderColor: null, borderWidth: 2, shape: 'pill', bold: true, fontSize: 16,
        fontFamily: DEFAULT_FONT, textAlign: 'center', icon: '', image: null, collapsed: false
      }
    }
  };
}

// ===================== 애플리케이션 상태 =====================

const App = {
  projects: loadAllProjects(),
  folders: loadAllFolders(),
  currentFolderId: null,
  current: null,
  selectedNodeId: null,
  selectedIds: new Set(),
  history: [],
  future: [],
  pan: { x: 200, y: 600 },
  zoom: 1,
};

// ===================== 로그인 (아이디/비밀번호) =====================

function isAuthed() {
  return localStorage.getItem(AUTH_KEY) === '1' || sessionStorage.getItem(AUTH_KEY) === '1';
}

function ensureFirebaseApp() {
  if (typeof firebase === 'undefined') return false;
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  return true;
}

function showLogin() {
  document.getElementById('login-view').classList.remove('hidden');
  document.getElementById('home-view').classList.add('hidden');
  document.getElementById('editor-view').classList.add('hidden');
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('login-id').value.trim();
  const pw = document.getElementById('login-pw').value;
  if (id === AUTH_ID && pw === AUTH_PW) {
    if (document.getElementById('login-remember').checked) localStorage.setItem(AUTH_KEY, '1');
    else sessionStorage.setItem(AUTH_KEY, '1');
    document.getElementById('login-error').classList.add('hidden');
    document.getElementById('login-view').classList.add('hidden');
    afterAuth();
  } else {
    document.getElementById('login-error').textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
    document.getElementById('login-error').classList.remove('hidden');
  }
});

document.getElementById('btn-logout').addEventListener('click', () => {
  if (!confirm('로그아웃 하시겠습니까?')) return;
  localStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(AUTH_KEY);
  if (typeof firebase !== 'undefined') firebase.auth().signOut().catch(() => {});
  if (cloudUnsub) { cloudUnsub(); cloudUnsub = null; }
  if (cloudFolderUnsub) { cloudFolderUnsub(); cloudFolderUnsub = null; }
  cloudReady = false;
  showLogin();
});

// ===================== 홈 화면 =====================

function renderHome() {
  document.getElementById('home-view').classList.remove('hidden');
  document.getElementById('editor-view').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  renderBreadcrumb();

  const list = document.getElementById('project-list');
  const folderIds = Object.keys(App.folders)
    .filter(id => (App.folders[id].parentId || null) === App.currentFolderId)
    .sort((a, b) => compareNames(App.folders[a].name, App.folders[b].name));
  const projectIds = Object.keys(App.projects)
    .filter(id => (App.projects[id].folderId || null) === App.currentFolderId)
    .sort((a, b) => (App.projects[b].updatedAt || 0) - (App.projects[a].updatedAt || 0));

  if (folderIds.length === 0 && projectIds.length === 0) {
    list.innerHTML = '<div class="empty-hint">아직 만든 마인드맵이 없습니다. "새 프로젝트"로 시작해보세요.</div>';
    return;
  }
  list.innerHTML = '';

  folderIds.forEach(id => {
    const f = App.folders[id];
    const card = document.createElement('div');
    card.className = 'folder-card';
    card.innerHTML = `<div class="fc-actions">
        <button class="fc-move" title="폴더 이동">📦</button>
        <button class="fc-rename" title="이름 변경">✏️</button>
        <button class="fc-delete" title="삭제">✕</button>
      </div>
      <div class="fc-icon">📁</div>
      <div class="fc-title">${escapeHtml(f.name)}</div>`;
    card.addEventListener('click', (e) => {
      if (e.target.closest('.fc-actions')) return;
      App.currentFolderId = id;
      renderHome();
    });
    card.querySelector('.fc-move').addEventListener('click', (e) => {
      e.stopPropagation();
      const exclude = collectFolderAndDescendants(id);
      openFolderPicker(e.clientX, e.clientY, exclude, (targetId) => moveFolderTo(id, targetId));
    });
    card.querySelector('.fc-rename').addEventListener('click', (e) => {
      e.stopPropagation();
      const name = prompt('새 폴더 이름을 입력하세요', f.name);
      if (name === null || !name.trim()) return;
      f.name = name.trim();
      f.updatedAt = Date.now();
      saveAllFolders(App.folders);
      pushFolderToCloud(f);
      renderHome();
    });
    card.querySelector('.fc-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteFolder(id);
    });
    list.appendChild(card);
  });

  projectIds.forEach(id => {
    const p = App.projects[id];
    const card = document.createElement('div');
    card.className = 'project-card';
    const count = Object.keys(p.nodes || {}).length;
    card.innerHTML = `<button class="pc-move" title="폴더로 이동">📦</button>
      <button class="pc-delete" title="삭제">✕</button>
      <div class="pc-title">${escapeHtml(p.name)}</div>
      <div class="pc-meta">노드 ${count}개 · ${p.updatedAt ? new Date(p.updatedAt).toLocaleString() : ''}</div>`;
    card.addEventListener('click', (e) => {
      if (e.target.classList.contains('pc-delete') || e.target.classList.contains('pc-move')) return;
      openProject(id);
    });
    card.querySelector('.pc-move').addEventListener('click', (e) => {
      e.stopPropagation();
      openFolderPicker(e.clientX, e.clientY, null, (targetId) => moveProjectTo(id, targetId));
    });
    card.querySelector('.pc-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      if (confirm(`"${p.name}" 프로젝트를 삭제할까요?`)) {
        delete App.projects[id];
        saveAllProjects(App.projects);
        deleteProjectFromCloud(id);
        renderHome();
      }
    });
    list.appendChild(card);
  });
}

function renderBreadcrumb() {
  const bc = document.getElementById('folder-breadcrumb');
  bc.innerHTML = '';
  const home = document.createElement('span');
  home.className = 'bc-item' + (App.currentFolderId ? '' : ' current');
  home.textContent = '🏠 홈';
  home.addEventListener('click', () => { App.currentFolderId = null; renderHome(); });
  bc.appendChild(home);
  const path = folderPath(App.currentFolderId);
  path.forEach((f, i) => {
    const sep = document.createElement('span');
    sep.className = 'bc-sep'; sep.textContent = '/';
    bc.appendChild(sep);
    const item = document.createElement('span');
    item.className = 'bc-item' + (i === path.length - 1 ? ' current' : '');
    item.textContent = f.name;
    item.addEventListener('click', () => { App.currentFolderId = f.id; renderHome(); });
    bc.appendChild(item);
  });
}

function folderPath(folderId) {
  const path = [];
  let cur = folderId;
  while (cur) {
    const f = App.folders[cur];
    if (!f) break;
    path.unshift(f);
    cur = f.parentId;
  }
  return path;
}

function collectFolderAndDescendants(folderId) {
  const ids = [folderId];
  let changed = true;
  while (changed) {
    changed = false;
    Object.values(App.folders).forEach(f => {
      if (f.parentId && ids.includes(f.parentId) && !ids.includes(f.id)) { ids.push(f.id); changed = true; }
    });
  }
  return ids;
}

function isFolderDescendant(ancestorId, candidateId) {
  let f = App.folders[candidateId];
  while (f && f.parentId) {
    if (f.parentId === ancestorId) return true;
    f = App.folders[f.parentId];
  }
  return false;
}

function deleteFolder(folderId) {
  const folder = App.folders[folderId];
  if (!folder) return;
  const allIds = collectFolderAndDescendants(folderId);
  const projectsInside = Object.values(App.projects).filter(p => allIds.includes(p.folderId));
  const subFolderCount = allIds.length - 1;
  const msg = subFolderCount || projectsInside.length
    ? `"${folder.name}" 폴더를 삭제하면 하위 폴더 ${subFolderCount}개와 마인드맵 ${projectsInside.length}개가 모두 삭제됩니다. 계속할까요?`
    : `"${folder.name}" 폴더를 삭제할까요?`;
  if (!confirm(msg)) return;
  projectsInside.forEach(p => {
    delete App.projects[p.id];
    deleteProjectFromCloud(p.id);
  });
  allIds.forEach(fid => {
    delete App.folders[fid];
    deleteFolderFromCloud(fid);
  });
  saveAllProjects(App.projects);
  saveAllFolders(App.folders);
  if (allIds.includes(App.currentFolderId)) App.currentFolderId = folder.parentId || null;
  renderHome();
}

function moveFolderTo(folderId, newParentId) {
  if (folderId === newParentId) return;
  if (newParentId && isFolderDescendant(folderId, newParentId)) { alert('하위 폴더로는 이동할 수 없습니다.'); return; }
  const folder = App.folders[folderId];
  if (!folder) return;
  folder.parentId = newParentId || null;
  folder.updatedAt = Date.now();
  saveAllFolders(App.folders);
  pushFolderToCloud(folder);
  renderHome();
}

function moveProjectTo(projectId, folderId) {
  const p = App.projects[projectId];
  if (!p) return;
  p.folderId = folderId || null;
  p.updatedAt = Date.now();
  saveAllProjects(App.projects);
  pushProjectToCloud(p);
  renderHome();
}

function buildFolderOptionsList(excludeIds) {
  const items = [];
  function walk(parentId, depth) {
    Object.values(App.folders)
      .filter(f => (f.parentId || null) === parentId)
      .sort((a, b) => compareNames(a.name, b.name))
      .forEach(f => {
        if (excludeIds && excludeIds.includes(f.id)) return;
        items.push({ id: f.id, name: f.name, depth });
        walk(f.id, depth + 1);
      });
  }
  walk(null, 0);
  return items;
}

function openFolderPicker(clientX, clientY, excludeIds, onSelect) {
  const menu = document.getElementById('context-menu');
  menu.innerHTML = '';
  menu.appendChild(cmItem('📂 최상위(홈)', () => onSelect(null)));
  buildFolderOptionsList(excludeIds).forEach(item => {
    const label = '　'.repeat(item.depth) + '📁 ' + item.name;
    menu.appendChild(cmItem(label, () => onSelect(item.id)));
  });
  placeContextMenu(clientX, clientY);
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// keepView: 보던 화면을 그대로 둘 때 (다른 이름으로 저장)
function openProject(id, keepView) {
  App.current = JSON.parse(JSON.stringify(App.projects[id]));
  App.selectedNodeId = App.current.rootId;
  App.history = []; App.future = [];
  App.pan = { x: window.innerWidth/2, y: window.innerHeight/2 - 40 };
  App.zoom = 1;
  document.getElementById('home-view').classList.add('hidden');
  document.getElementById('editor-view').classList.remove('hidden');
  document.getElementById('project-name').value = App.current.name;
  // 따로 선 형태를 고른 적 없는 마인드맵은 마지막으로 고른 형태로 보여줌
  if (!App.current.lineStyleChosen && (App.current.lineStyle || 'elbow') === 'elbow') {
    App.current.lineStyle = preferredLineStyle();
  }
  App.savedContent = contentOf(App.current);
  if (keepView) {
    App.pan = { ...keepView.pan }; App.zoom = keepView.zoom;
    render();
    return;
  }
  showWholeMap();
}

// 전체 마인드맵이 보이게 함. 작은 맵은 100%보다 크게 확대하지 않음
function showWholeMap() {
  const opened = App.current;
  // 이미지는 크기를 읽은 뒤에야 노드 크기가 정해지므로, 다 읽으면 한 번 더 맞춤
  const loading = Object.values(opened.nodes)
    .filter(n => n.image && !imageSizes.get(n.image))
    .map(n => new Promise(done => {
      const probe = new Image();
      probe.onload = () => {
        imageSizes.set(n.image, { w: probe.naturalWidth || IMG_DEFAULT, h: probe.naturalHeight || IMG_DEFAULT });
        done();
      };
      probe.onerror = done;
      probe.src = n.image;
    }));
  render();
  fitView(1);
  if (loading.length) Promise.all(loading).then(() => {
    if (App.current !== opened) return;
    render();
    fitView(1);
  });
}

const contentOf = (project) => JSON.stringify({ ...project, updatedAt: 0 });

// force: 사용자가 직접 저장을 누른 경우
function persistCurrentProject(force) {
  if (!App.current) return Promise.resolve();
  // 바뀐 것이 없으면 저장하지 않음: 열어 두기만 한 화면이 다른 탭·PC의 최신 내용을 덮어쓰지 않도록
  const content = contentOf(App.current);
  if (force !== true && content === App.savedContent) return Promise.resolve();
  App.savedContent = content;
  App.current.updatedAt = Date.now();
  App.projects[App.current.id] = JSON.parse(JSON.stringify(App.current));
  saveAllProjects(App.projects);
  return pushProjectToCloud(App.projects[App.current.id]);
}

let toastTimer = null;
function showToast(message, isError) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.toggle('error', !!isError);
  el.classList.remove('hidden');
  requestAnimationFrame(() => el.classList.add('show'));
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.classList.add('hidden'), 250);
  }, isError ? 3000 : 1600);
}

// 이름과 저장할 폴더를 고르는 창
function openSaveAsDialog() {
  if (!App.current) return;
  const input = document.getElementById('save-as-name');
  input.value = `${App.current.name} 복사본`;
  fillSaveFolderSelect(App.folders[App.current.folderId] ? App.current.folderId : '');
  document.getElementById('save-as-dialog').showModal();
  input.select();
}

function fillSaveFolderSelect(selectedId) {
  const select = document.getElementById('save-as-folder');
  select.innerHTML = '';
  select.add(new Option('🏠 홈 (최상위)', ''));
  buildFolderOptionsList().forEach(item => select.add(new Option('　'.repeat(item.depth + 1) + '📁 ' + item.name, item.id)));
  select.value = selectedId || '';
}

function createFolder(name, parentId) {
  const folder = { id: uid(), name, parentId, updatedAt: Date.now() };
  App.folders[folder.id] = folder;
  saveAllFolders(App.folders);
  pushFolderToCloud(folder);
  return folder;
}

function saveProjectAs(newName, folderId) {
  if (!App.current) return;
  const copy = JSON.parse(JSON.stringify(App.current));
  copy.id = uid();
  copy.name = newName;
  copy.folderId = folderId;
  copy.updatedAt = Date.now();
  App.projects[copy.id] = copy;
  saveAllProjects(App.projects);
  pushProjectToCloud(copy);
  openProject(copy.id, { pan: App.pan, zoom: App.zoom });
  const where = App.folders[folderId] ? App.folders[folderId].name : '홈';
  showToast(`"${where}" 폴더에 "${newName}"(으)로 저장되었습니다`);
}

function goHome() {
  persistCurrentProject();
  App.current = null;
  renderHome();
}

// ===================== 클라우드 동기화 (Firebase Firestore) =====================

let cloudReady = false;
let cloudDb = null;
let cloudUnsub = null;
let cloudFolderUnsub = null;

function cloudCollectionRef() {
  return cloudDb.collection('mindmap_data').doc(AUTH_ID).collection('projects');
}

function cloudFolderCollectionRef() {
  return cloudDb.collection('mindmap_data').doc(AUTH_ID).collection('folders');
}

function initCloudSync() {
  if (!ensureFirebaseApp()) return;
  try {
    const proceed = () => {
      cloudDb = firebase.firestore();
      cloudReady = true;
      if (cloudUnsub) cloudUnsub();
      cloudUnsub = cloudCollectionRef().onSnapshot((snap) => {
        let changed = false;
        snap.docChanges().forEach(change => {
          const id = change.doc.id;
          if (change.type === 'removed') {
            if (App.projects[id]) { delete App.projects[id]; changed = true; }
            return;
          }
          const remote = change.doc.data();
          const local = App.projects[id];
          if (!local || (remote.updatedAt || 0) > (local.updatedAt || 0)) {
            App.projects[id] = remote;
            if (!App.current || App.current.id !== id) changed = true;
          }
        });
        if (changed) {
          saveAllProjects(App.projects);
          if (!App.current) renderHome();
        }
        if (pendingOpenProjectId && App.projects[pendingOpenProjectId]) {
          const id = pendingOpenProjectId;
          pendingOpenProjectId = null;
          openProject(id);
        }
      }, (err) => console.error('동기화 수신 오류', err));

      if (cloudFolderUnsub) cloudFolderUnsub();
      cloudFolderUnsub = cloudFolderCollectionRef().onSnapshot((snap) => {
        let changed = false;
        snap.docChanges().forEach(change => {
          const id = change.doc.id;
          if (change.type === 'removed') {
            if (App.folders[id]) { delete App.folders[id]; changed = true; }
            return;
          }
          const remote = change.doc.data();
          const local = App.folders[id];
          if (!local || (remote.updatedAt || 0) > (local.updatedAt || 0)) {
            App.folders[id] = remote;
            changed = true;
          }
        });
        if (changed) {
          saveAllFolders(App.folders);
          if (!App.current) renderHome();
        }
      }, (err) => console.error('폴더 동기화 수신 오류', err));
    };
    if (firebase.auth().currentUser) {
      proceed();
    } else {
      firebase.auth().signInAnonymously().then(proceed).catch(err => console.error('Firebase 익명 로그인 실패', err));
    }
  } catch (err) {
    console.error('Firebase 초기화 실패', err);
  }
}

function pushProjectToCloud(project) {
  if (!cloudReady || !project) return Promise.resolve();
  return cloudCollectionRef().doc(project.id).set(project).catch(err => {
    console.error('클라우드 저장 실패', err);
    throw err;
  });
}

function deleteProjectFromCloud(id) {
  if (!cloudReady) return;
  cloudCollectionRef().doc(id).delete().catch(err => console.error('클라우드 삭제 실패', err));
}

function pushFolderToCloud(folder) {
  if (!cloudReady || !folder) return;
  cloudFolderCollectionRef().doc(folder.id).set(folder).catch(err => console.error('폴더 클라우드 저장 실패', err));
}

function deleteFolderFromCloud(id) {
  if (!cloudReady) return;
  cloudFolderCollectionRef().doc(id).delete().catch(err => console.error('폴더 클라우드 삭제 실패', err));
}

function pullProjectFromCloud(projectId) {
  if (!cloudReady) { showToast('⚠ 클라우드에 연결되어 있지 않습니다', true); return; }
  cloudCollectionRef().doc(projectId).get().then(doc => {
    if (!doc.exists) { showToast('⚠ 클라우드에 저장된 버전이 없습니다', true); return; }
    if (!confirm('클라우드의 최신 버전을 가져오면 지금 화면의 변경 내용은 사라집니다. 계속할까요?')) return;
    const remote = doc.data();
    App.projects[projectId] = remote;
    saveAllProjects(App.projects);
    if (App.current && App.current.id === projectId) {
      App.current = JSON.parse(JSON.stringify(remote));
      App.selectedNodeId = App.current.rootId;
      App.selectedIds = new Set();
      App.history = []; App.future = [];
      App.savedContent = contentOf(App.current);
      document.getElementById('project-name').value = App.current.name;
      render();
    }
    showToast('☁ 클라우드에서 불러왔습니다');
  }).catch(err => {
    console.error('클라우드 가져오기 실패', err);
    showToast('⚠ 클라우드에서 가져오는 중 오류가 발생했습니다', true);
  });
}

function pullAllFromCloud() {
  if (!cloudReady) { showToast('⚠ 클라우드에 연결되어 있지 않습니다', true); return; }
  Promise.all([cloudCollectionRef().get(), cloudFolderCollectionRef().get()]).then(([projSnap, folderSnap]) => {
    projSnap.forEach(doc => { App.projects[doc.id] = doc.data(); });
    folderSnap.forEach(doc => { App.folders[doc.id] = doc.data(); });
    saveAllProjects(App.projects);
    saveAllFolders(App.folders);
    if (!App.current) renderHome();
    showToast('☁ 클라우드 목록을 새로고침했습니다');
  }).catch(err => {
    console.error('클라우드 가져오기 실패', err);
    showToast('⚠ 클라우드에서 가져오는 중 오류가 발생했습니다', true);
  });
}

// ===================== Undo/Redo =====================

function snapshot() {
  App.history.push(JSON.stringify(App.current));
  if (App.history.length > 60) App.history.shift();
  App.future = [];
}

function undo() {
  if (App.history.length === 0) return;
  App.future.push(JSON.stringify(App.current));
  App.current = JSON.parse(App.history.pop());
  render();
}

function redo() {
  if (App.future.length === 0) return;
  App.history.push(JSON.stringify(App.current));
  App.current = JSON.parse(App.future.pop());
  render();
}

// ===================== 트리 연산 =====================

function getNode(id) { return App.current.nodes[id]; }

function makeNode(id, parentId, opts) {
  return Object.assign({
    id, parentId, children: [], text: '새 노드', x: 0, y: 0,
    bg: '#4a63e7', borderColor: null, borderWidth: 2, shape: 'rounded', bold: false, fontSize: 14,
    fontFamily: DEFAULT_FONT, fontColor: null, textAlign: 'auto', icon: '', image: null, collapsed: false
  }, opts);
}

function addChildNode(parentId, atX, atY) {
  snapshot();
  const parent = getNode(parentId);
  const theme = THEMES.find(t => t.id === App.current.theme) || THEMES[0];
  const depth = nodeDepth(parentId);
  const color = depth === 0 ? theme.palette[parent.children.length % theme.palette.length] : parent.bg;
  const id = uid();
  let x, y;
  if (atX !== undefined) { x = atX; y = atY; }
  else {
    const dir = nodeSide(parentId);
    const parentReach = parentId === App.current.rootId ? measuredHalfWidth(parentId) : measuredHalfWidth(parentId) * 2;
    x = parent.x + dir * (parentReach + 60);
    y = parent.y + parent.children.length * 64 - (parent.children.length ? 32 : 0);
  }
  App.current.nodes[id] = makeNode(id, parentId, { text: '새 노드', x, y, bg: color, shape: 'rounded', fontSize: 14 });
  parent.children.push(id);
  parent.collapsed = false;
  App.selectedNodeId = id;
  render();
  persistCurrentProject();
  focusNodeText(id, true);
  return id;
}

function addSiblingNode(nodeId) {
  const node = getNode(nodeId);
  if (!node.parentId) {
    if (nodeId === App.current.rootId) { addChildNode(nodeId); return; }
    snapshot();
    const id = uid();
    App.current.nodes[id] = makeNode(id, null, { text: '새 노드', x: node.x, y: node.y + 80, bg: node.bg, shape: node.shape });
    App.selectedNodeId = id;
    render();
    persistCurrentProject();
    focusNodeText(id, true);
    return;
  }
  snapshot();
  const parent = getNode(node.parentId);
  const id = uid();
  let sibX = node.x;
  if (node.parentId === App.current.rootId) {
    const dir = nodeSide(node.parentId);
    sibX = parent.x + dir * (measuredHalfWidth(node.parentId) + 60);
  }
  App.current.nodes[id] = makeNode(id, node.parentId, { text: '새 노드', x: sibX, y: node.y + 64, bg: node.bg, shape: node.shape });
  const idx = parent.children.indexOf(nodeId);
  parent.children.splice(idx + 1, 0, id);
  App.selectedNodeId = id;
  render();
  persistCurrentProject();
  focusNodeText(id, true);
}

function createFloatingNode(x, y) {
  snapshot();
  const id = uid();
  App.current.nodes[id] = makeNode(id, null, { text: '새 노드', x, y, bg: '#868E96', shape: 'rounded' });
  App.selectedNodeId = id;
  render();
  persistCurrentProject();
  focusNodeText(id, true);
}

// 화면 가운데에 선 없는 노드를 만듦. 다른 노드와 겹치면 아래 빈자리를 찾음
function addStandaloneNode() {
  if (!App.current) return;
  const r = document.getElementById('canvas-wrap').getBoundingClientRect();
  const boxes = Array.from(document.querySelectorAll('.mm-node'), el => el.getBoundingClientRect());
  const x = r.left + r.width / 2, halfW = 90 * App.zoom, halfH = 26 * App.zoom;
  let y = r.top + r.height / 2;
  while (boxes.some(b => b.left < x + halfW && b.right > x - halfW && b.top < y + halfH && b.bottom > y - halfH)) y += halfH;
  const p = screenToCanvas(x, y);
  createFloatingNode(p.x, p.y);
  scrollNodeIntoView(App.selectedNodeId);
}

function deleteNode(nodeId) {
  if (nodeId === App.current.rootId) { alert('중심 주제는 삭제할 수 없습니다.'); return; }
  const node = getNode(nodeId);
  snapshot();
  removeBranches([nodeId]);
  App.selectedNodeId = node.parentId || App.current.rootId;
  render();
  persistCurrentProject();
}

function deleteSelectedNodes() {
  const ids = App.selectedIds.size ? Array.from(App.selectedIds) : (App.selectedNodeId ? [App.selectedNodeId] : []);
  const targets = ids.filter(id => id !== App.current.rootId && getNode(id));
  if (!targets.length) {
    if (ids.includes(App.current.rootId)) alert('중심 주제는 삭제할 수 없습니다.');
    return;
  }
  snapshot();
  removeBranches(targets);
  App.selectedIds = new Set([App.current.rootId]);
  App.selectedNodeId = App.current.rootId;
  render();
  persistCurrentProject();
}

function nodeDepth(id) {
  let d = 0, n = getNode(id);
  while (n.parentId) { d++; n = getNode(n.parentId); }
  return d;
}

// ---- 복사/붙여넣기 ----
let _clipboard = null;
function copySelectedNodes() {
  const ids = App.selectedIds.size ? Array.from(App.selectedIds) : (App.selectedNodeId ? [App.selectedNodeId] : []);
  if (!ids.length) return;
  _clipboard = ids.map(id => JSON.parse(JSON.stringify(getNode(id))));
  showToast(`${ids.length}개 노드 복사됨 (Ctrl+V로 붙여넣기)`);
}
function pasteNodes() {
  if (!_clipboard || !_clipboard.length || !App.current) return;
  snapshot();
  const offset = 60;
  const idMap = {};
  _clipboard.forEach(src => {
    const newId = 'n' + Date.now() + Math.random().toString(36).slice(2, 6);
    idMap[src.id] = newId;
  });
  const pasted = [];
  _clipboard.forEach(src => {
    const newId = idMap[src.id];
    const parentId = src.parentId && idMap[src.parentId] ? idMap[src.parentId] : App.selectedNodeId || App.current.rootId;
    const parent = getNode(parentId);
    const newNode = Object.assign({}, src, {
      id: newId, parentId,
      children: src.children.map(c => idMap[c] || c).filter(c => idMap[c]),
      x: src.x + offset, y: src.y + offset
    });
    if (src.extraParents) newNode.extraParents = src.extraParents.map(p => idMap[p]).filter(Boolean);
    App.current.nodes[newId] = newNode;
    if (parent && !parent.children.includes(newId)) parent.children.push(newId);
    pasted.push(newId);
  });
  App.selectedNodeId = pasted[0];
  App.selectedIds = new Set(pasted);
  render();
  persistCurrentProject();
  showToast(`${pasted.length}개 노드 붙여넣기 완료`);
}

// ---- 전체 접기/펼치기 ----
function collapseAll() {
  if (!App.current) return;
  snapshot();
  Object.values(App.current.nodes).forEach(n => { if (n.children.length) n.collapsed = true; });
  render();
  persistCurrentProject();
}
function expandAll() {
  if (!App.current) return;
  snapshot();
  Object.values(App.current.nodes).forEach(n => { n.collapsed = false; });
  render();
  persistCurrentProject();
}

// ---- 방향키 노드 탐색 ----
function navigateByArrow(id, key) {
  const n = getNode(id);
  if (!n) return;
  let target = null;
  if (key === 'ArrowLeft') {
    if (n.parentId && nodeHorizontalSide(n) !== 'right') target = n.parentId;
    else if (n.children.length) target = n.children.find(c => nodeHorizontalSide(getNode(c)) === 'left') || null;
  } else if (key === 'ArrowRight') {
    if (n.parentId && nodeHorizontalSide(n) === 'right') target = n.parentId;
    else if (n.children.length) target = n.children.find(c => nodeHorizontalSide(getNode(c)) === 'right') || n.children[0];
  } else if (key === 'ArrowUp' || key === 'ArrowDown') {
    if (n.parentId) {
      const siblings = getNode(n.parentId).children;
      const idx = siblings.indexOf(id);
      target = key === 'ArrowUp' ? siblings[idx - 1] : siblings[idx + 1];
    }
  }
  if (target && getNode(target)) {
    App.selectedNodeId = target;
    App.selectedIds = new Set([target]);
    render();
    scrollNodeIntoView(target);
  }
}
function scrollNodeIntoView(id) {
  const n = getNode(id);
  if (!n) return;
  const vx = App.pan.x + App.zoom * n.x;
  const vy = App.pan.y + App.zoom * n.y;
  const margin = 100;
  const wrap = document.getElementById('canvas-wrap');
  const vw = wrap.clientWidth, vh = wrap.clientHeight;
  if (vx < margin || vx > vw - margin || vy < margin || vy > vh - margin) {
    App.pan.x += vw / 2 - vx;
    App.pan.y += vh / 2 - vy;
    updateZoomTransform();
  }
}

function nodeSide(parentId) {
  const root = getNode(App.current.rootId);
  if (parentId === App.current.rootId) {
    const kids = root.children.map(getNode);
    const leftCount = kids.filter(k => k.x < root.x).length;
    const rightCount = kids.length - leftCount;
    return rightCount <= leftCount ? 1 : -1;
  }
  return getNode(parentId).x < root.x ? -1 : 1;
}

function isDescendant(ancestorId, candidateId) {
  let n = getNode(candidateId);
  while (n.parentId) {
    if (n.parentId === ancestorId) return true;
    n = getNode(n.parentId);
  }
  return false;
}

function reparentNode(nodeId, newParentId) {
  if (nodeId === newParentId) return false;
  if (nodeId === App.current.rootId) return false;
  if (isDescendant(nodeId, newParentId)) return false;
  const node = getNode(nodeId);
  if (node.parentId === newParentId) return false;
  snapshot();
  if (node.parentId) {
    const oldParent = getNode(node.parentId);
    oldParent.children = oldParent.children.filter(c => c !== nodeId);
  }
  const newParent = getNode(newParentId);
  newParent.children.push(nodeId);
  newParent.collapsed = false;
  node.parentId = newParentId;
  render();
  persistCurrentProject();
  return true;
}

// ===================== 여러 노드에 연결된 공통 자식 =====================
// parentId/children 은 기본 가지, extraParents 는 추가로 연결선을 긋는 부모들

// from 에서 가지나 추가 연결을 따라 to 에 닿는지 (순환 연결 방지)
function reaches(from, to) {
  const all = Object.values(App.current.nodes);
  const seen = new Set([from]), stack = [from];
  while (stack.length) {
    const cur = stack.pop();
    const next = getNode(cur).children.concat(all.filter(n => n.extraParents?.includes(cur)).map(n => n.id));
    for (const id of next) {
      if (id === to) return true;
      if (getNode(id) && !seen.has(id)) { seen.add(id); stack.push(id); }
    }
  }
  return false;
}

// 옮기거나 지운 뒤 의미가 없어진 연결을 정리
function cleanLinks() {
  Object.values(App.current.nodes).forEach(n => {
    if (!n.extraParents) return;
    const keep = [...new Set(n.extraParents)].filter(p => p !== n.id && p !== n.parentId && getNode(p) && !reaches(n.id, p));
    if (keep.length && n.parentId) n.extraParents = keep;
    else delete n.extraParents;
  });
}

function removeBranches(ids) {
  const nodes = App.current.nodes;
  const doomed = new Set();
  const mark = id => { if (nodes[id]) { doomed.add(id); nodes[id].children.forEach(mark); } };
  ids.forEach(mark);
  const spare = id => { doomed.delete(id); nodes[id].children.filter(c => !ids.includes(c)).forEach(spare); };
  // 지우지 않는 노드에도 연결된 자식은 남겨서 그 노드의 가지로 옮김
  let moved = true;
  while (moved) {
    moved = false;
    for (const id of Array.from(doomed)) {
      const n = nodes[id];
      if (ids.includes(id) || !doomed.has(id)) continue;
      const heir = (n.extraParents || []).find(p => nodes[p] && !doomed.has(p));
      if (!heir) continue;
      nodes[n.parentId].children = nodes[n.parentId].children.filter(c => c !== id);
      nodes[heir].children.push(id);
      n.parentId = heir;
      spare(id);
      moved = true;
    }
  }
  doomed.forEach(id => delete nodes[id]);
  Object.values(nodes).forEach(n => { n.children = n.children.filter(c => nodes[c]); });
}

function parentEdge(p, dir) {
  const half = measuredHalfWidth(p.id);
  return p.x + dir * (p.id === App.current.rootId ? half : half * 2);
}

// 연결선이 둘 이상 모이는 노드의 부모 끝점과 합쳐지는 세로선 위치 (아니면 null)
function sharedGeometry(n) {
  const extras = (n.extraParents || []).filter(p => getNode(p) && !isHiddenByCollapse(p));
  if (!extras.length || !n.parentId) return null;
  const parents = [n.parentId, ...extras].map(getNode);
  const dir = n.x < getNode(App.current.rootId).x ? -1 : 1;
  const ends = parents.map(p => ({ x: parentEdge(p, dir), y: p.y, bg: n.bg }));
  const outer = dir * Math.max(...ends.map(e => dir * e.x));
  // 접기 버튼에 가려지지 않을 만큼 떨어뜨림
  const trunkX = outer + dir * Math.min(42, Math.max(10, Math.abs(n.x - outer) / 2));
  return { parents, dir, ends, outer, trunkX };
}

function nodeRect(n) {
  const el = document.querySelector(`.mm-node[data-id="${n.id}"]`);
  const w = measuredHalfWidth(n.id) * 2, h = el ? el.offsetHeight : DEFAULT_NODE_H;
  const side = nodeHorizontalSide(n);
  const left = side === 'left' ? n.x - w : side === 'center' ? n.x - w / 2 : n.x;
  return { left, right: left + w, top: n.y - h / 2, bottom: n.y + h / 2 };
}

// 공통 자식을 부모들 바깥쪽, 세로로는 가운데에 둠 (다른 노드와 겹치면 높이는 그대로)
function alignShared(onlyId) {
  Object.values(App.current.nodes)
    .filter(n => (!onlyId || n.id === onlyId) && !isHiddenByCollapse(n.id) && n.extraParents)
    .sort((a, b) => nodeDepth(a.id) - nodeDepth(b.id))
    .forEach(n => {
      const g = sharedGeometry(n);
      if (!g) return;
      const need = g.outer + g.dir * gapFor(getNode(n.parentId), [n], g.dir);
      const dx = g.dir * (need - n.x) > 0 ? need - n.x : 0;
      if (dx) { n.x += dx; shiftDescendants(n.id, dx, 0); }
      const ys = g.parents.map(p => p.y);
      const dy = (Math.min(...ys) + Math.max(...ys)) / 2 - n.y;
      if (Math.abs(dy) < 1) return;
      const branch = Object.values(App.current.nodes)
        .filter(m => !isHiddenByCollapse(m.id) && (m.id === n.id || isDescendant(n.id, m.id)));
      const others = Object.values(App.current.nodes)
        .filter(m => !isHiddenByCollapse(m.id) && !branch.includes(m)).map(nodeRect);
      const blocked = branch.map(nodeRect).some(r => others.some(o =>
        r.left < o.right && r.right > o.left && r.top + dy < o.bottom + 6 && r.bottom + dy > o.top - 6));
      if (!blocked) { n.y += dy; shiftDescendants(n.id, 0, dy); }
    });
}

// 연결 핸들로 두 노드를 이었을 때
function connectNodes(fromId, toId) {
  const rootId = App.current.rootId;
  let parent = getNode(fromId), child = getNode(toId);
  const attached = n => n.id === rootId || !!n.parentId;
  // 연결이 없던 개별 노드는 끌기 시작한 노드의 자식이 됨
  if (!attached(parent) || !attached(child)) { reparentNode(toId, fromId); return; }
  // 중심에서 더 먼 쪽이 자식 (어느 쪽에서 끌어도 같음). 같은 단계면 놓은 쪽이 자식
  if (nodeDepth(parent.id) > nodeDepth(child.id)) [parent, child] = [child, parent];
  if (child.parentId === parent.id || child.extraParents?.includes(parent.id)) { showToast('이미 연결되어 있습니다'); return; }
  if (reaches(child.id, parent.id)) { showToast('하위 노드를 상위에 연결할 수는 없습니다'); return; }
  if (parent.id !== rootId && nodeHorizontalSide(parent) !== nodeHorizontalSide(child)) {
    showToast('같은 쪽 가지의 노드끼리만 연결할 수 있습니다'); return;
  }
  snapshot();
  (child.extraParents = child.extraParents || []).push(parent.id);
  render();
  alignShared(child.id);
  render();
  persistCurrentProject();
}

// 선택한 여러 노드에 함께 연결된 새 자식 만들기
function addSharedChild(ids, clickedId) {
  const rootId = App.current.rootId;
  const parents = ids.map(getNode).filter(n => n && (n.id === rootId || n.parentId));
  if (parents.length < 2) { showToast('가지에 연결된 노드를 2개 이상 선택하세요'); return; }
  const sides = new Set(parents.filter(p => p.id !== rootId).map(nodeHorizontalSide));
  if (sides.size > 1) { showToast('같은 쪽 가지의 노드끼리만 연결할 수 있습니다'); return; }
  const first = parents.find(p => p.id === clickedId) || parents[0];
  const childId = addChildNode(first.id);
  const child = getNode(childId);
  child.extraParents = parents.filter(p => p !== first).map(p => p.id);
  App.selectedIds = new Set([childId]);
  render();
  alignShared(childId);
  render();
  persistCurrentProject();
}

function unlinkParent(childId, parentId) {
  const child = getNode(childId);
  snapshot();
  if (child.parentId === parentId) {
    const next = child.extraParents[0];
    getNode(parentId).children = getNode(parentId).children.filter(c => c !== childId);
    getNode(next).children.push(childId);
    getNode(next).collapsed = false;
    child.parentId = next;
  } else child.extraParents = child.extraParents.filter(p => p !== parentId);
  render();
  autoArrange({ afterDrop: true });
}

// ===================== 드래그 앤 드롭: 노드 위에 올리면 그 노드의 자식 =====================

function findDropTarget(moving, x, y) {
  const el = document.elementsFromPoint(x, y)
    .map(e => e.closest && e.closest('.mm-node'))
    .find(e => e && !moving.has(e.dataset.id));
  return el ? { el, id: el.dataset.id } : null;
}

// 함께 끌 노드와 원래 위치: 선택한 노드 + 접힌 노드의 하위 가지
function dragGroupOrigins() {
  const origins = new Map();
  const add = (nid) => {
    const n = getNode(nid);
    if (!n) return;
    origins.set(nid, { x: n.x, y: n.y });
    if (n.collapsed) n.children.forEach(function addAll(c) {
      origins.set(c, { x: getNode(c).x, y: getNode(c).y });
      getNode(c).children.forEach(addAll);
    });
  };
  App.selectedIds.forEach(add);
  return origins;
}

function finishGroupDrag(dragId, group, e) {
  const drop = dragId !== App.current.rootId ? findDropTarget(new Set(group.keys()), e.clientX, e.clientY) : null;
  const dropped = new Map();
  group.forEach((o, id) => {
    const n = getNode(id);
    dropped.set(id, { x: n.x, y: n.y });
    n.x = o.x; n.y = o.y; // 실행취소가 원래 위치로 돌아가도록
  });
  if (!drop) {
    snapshot();
    dropped.forEach((p, id) => Object.assign(getNode(id), p));
    render();
    persistCurrentProject();
  } else if (!moveGroup(Array.from(group.keys()), drop.id, screenToCanvas(e.clientX, e.clientY))) {
    render();
  }
}

// 여러 노드를 target의 자식으로 옮김. 함께 선택된 부모-자식 관계는 유지하고,
// 선택하지 않은 하위 노드는 원래 자리에 남김
function moveGroup(ids, targetId, pointer) {
  const rootId = App.current.rootId;
  const moving = new Set(ids.filter(id => id !== rootId));
  const tops = Array.from(moving).filter(id => {
    const parentId = getNode(id).parentId;
    return !moving.has(parentId) && parentId !== targetId;
  });
  if (!tops.length) return false;
  const movers = new Set();
  const collect = (id) => { movers.add(id); getNode(id).children.filter(c => moving.has(c)).forEach(collect); };
  tops.forEach(collect);
  snapshot();
  const leftBehind = (id) => getNode(id).children.flatMap(c => movers.has(c) ? leftBehind(c) : [c]);
  tops.forEach(id => {
    const node = getNode(id);
    const left = leftBehind(id);
    left.forEach(c => { getNode(c).parentId = node.parentId; });
    if (node.parentId) {
      const siblings = getNode(node.parentId).children;
      siblings.splice(siblings.indexOf(id), 1, ...left);
    }
  });
  movers.forEach(id => { const n = getNode(id); n.children = n.children.filter(c => movers.has(c)); });
  const target = getNode(targetId);
  tops.sort((a, b) => getNode(a).y - getNode(b).y).forEach((id, i) => {
    const node = getNode(id);
    target.children.push(id);
    node.parentId = targetId;
    if (targetId === rootId) {
      node.x = target.x + (pointer.x < target.x ? -1 : 1);
      node.y = pointer.y + i;
    }
  });
  target.collapsed = false;
  render();
  autoArrange({ afterDrop: true });
  return true;
}

// 접힌 노드는 가지째, 펼친 노드는 그 노드만 옮김 (하위 노드는 원래 부모에 남음)
function moveNode(id, targetId, pointer) {
  const rootId = App.current.rootId;
  if (id === rootId || id === targetId) return false;
  const node = getNode(id), target = getNode(targetId);
  if (node.parentId === targetId) return false;
  const withSubtree = node.collapsed;
  if (withSubtree && isDescendant(id, targetId)) return false;
  snapshot();
  const left = withSubtree ? [] : node.children;
  left.forEach(c => { getNode(c).parentId = node.parentId; });
  if (node.parentId) {
    const siblings = getNode(node.parentId).children;
    siblings.splice(siblings.indexOf(id), 1, ...left);
  }
  if (!withSubtree) node.children = [];
  target.children.push(id);
  target.collapsed = false;
  node.parentId = targetId;
  // 중심 노드의 직계 자식은 놓은 쪽(좌/우)으로 뻗음
  if (targetId === rootId) {
    node.x = target.x + (pointer.x < target.x ? -1 : 1);
    node.y = pointer.y;
  }
  render();
  autoArrange({ afterDrop: true });
  return true;
}

function shiftDescendants(id, dx, dy) {
  getNode(id).children.forEach(c => {
    const n = getNode(c);
    n.x += dx; n.y += dy;
    shiftDescendants(c, dx, dy);
  });
}

// ===================== 자동 정렬 (버튼으로 실행) =====================

const H_GAP = 90, ROW_GAP = 22, DEFAULT_NODE_H = 38;

// 노드 하나가 세로로 차지하는 칸: 실제 높이 + 일정한 간격 (줄바꿈으로 길어져도 간격은 그대로)
function nodeSlot(id) {
  const el = document.querySelector(`.mm-node[data-id="${id}"]`);
  const n = getNode(id);
  const textH = Math.max(labelHeight(n.edgeLabel), labelHeight(n.lineTitle), labelHeight(n.lineTitleLeft));
  // 선 위의 글은 선 윗쪽에 놓이므로 위아래로 그만큼 자리가 필요함
  return Math.max((el && el.offsetHeight ? el.offsetHeight : DEFAULT_NODE_H) + ROW_GAP, textH ? 2 * (textH + 6) : 0);
}

function subtreeWeight(id, memo) {
  if (memo.has(id)) return memo.get(id);
  const n = getNode(id);
  let w = nodeSlot(id);
  if (!n.collapsed && n.children.length > 0) {
    w = Math.max(w, n.children.reduce((s, c) => s + subtreeWeight(c, memo), 0));
  }
  memo.set(id, w);
  return w;
}

// 자동 정렬 뒤에도 화면에서 제자리에 둘 노드: 선택한 노드, 없으면 화면 가운데에 가장 가까운 노드
function viewAnchor() {
  const wrap = document.getElementById('canvas-wrap');
  const vw = wrap.clientWidth, vh = wrap.clientHeight;
  const rootId = App.current.rootId;
  const offCenter = n => Math.hypot(App.pan.x + App.zoom * n.x - vw / 2, App.pan.y + App.zoom * n.y - vh / 2);
  const onScreen = n => {
    const x = App.pan.x + App.zoom * n.x, y = App.pan.y + App.zoom * n.y;
    return x >= 0 && x <= vw && y >= 0 && y <= vh;
  };
  // 떠 있는 개별 노드는 정렬 때 아래로 옮겨지므로 기준에서 제외
  const visible = Object.values(App.current.nodes).filter(n =>
    (n.id === rootId || isDescendant(rootId, n.id)) && !isHiddenByCollapse(n.id) && onScreen(n));
  return visible.find(n => n.id === App.selectedNodeId)
    || visible.sort((a, b) => offCenter(a) - offCenter(b))[0]
    || getNode(rootId);
}

function autoArrange(opts) {
  // 드롭 직후 정렬: 화면 배율·중심 노드 위치·좌우 배치를 유지 (실행취소 기록은 moveNode가 남김)
  const afterDrop = !!(opts && opts.afterDrop === true);
  if (!afterDrop) snapshot();
  const anchor = afterDrop ? null : viewAnchor();
  const anchorX = anchor && anchor.x, anchorY = anchor && anchor.y;
  const memo = new Map();
  const root = getNode(App.current.rootId);
  const keepX = afterDrop ? root.x : 0, keepY = afterDrop ? root.y : 0;
  root.children.forEach(id => { getNode(id).x -= root.x; getNode(id).y -= root.y; });
  root.x = 0; root.y = 0;
  const kids = root.children.slice();
  const left = [], right = [];
  kids.forEach(id => ((getNode(id).x < root.x ? left : right).push(id)));
  // 모두 한쪽으로 몰려있으면 교대로 재배분
  if (!afterDrop && (left.length === 0 || right.length === 0)) {
    left.length = 0; right.length = 0;
    [...kids].sort((a, b) => getNode(a).y - getNode(b).y)
             .forEach((id, i) => (i % 2 === 0 ? right : left).push(id));
  }
  left.sort((a, b) => getNode(a).y - getNode(b).y);
  right.sort((a, b) => getNode(a).y - getNode(b).y);
  const rootHalfW = measuredHalfWidth(App.current.rootId);

  function place(ids, dir) {
    const totalWeight = ids.reduce((s, id) => s + subtreeWeight(id, memo), 0) || 1;
    let cursor = -totalWeight / 2;
    const gap = gapFor(root, ids.map(getNode), dir);
    ids.forEach(id => {
      const w = subtreeWeight(id, memo);
      placeSubtree(id, dir, 1, cursor + w / 2, root.x, gap);
      cursor += w;
    });
  }
  function placeSubtree(id, dir, depth, yCenter, parentX, gap) {
    const n = getNode(id);
    const baseX = depth * H_GAP * 2.1;
    if (depth === 1) {
      n.x = dir * Math.max(baseX, rootHalfW + gap);
    } else {
      // 부모 노드의 실제 너비를 고려해 자식이 부모 바깥에 배치되도록 함
      const parentHalf = measuredHalfWidth(n.parentId);
      const parentFarEdge = parentX + dir * parentHalf * 2;
      n.x = dir * Math.max(baseX, Math.abs(parentFarEdge) + gap);
    }
    n.y = yCenter;
    // 접힌 가지의 숨은 노드도 함께 옮겨야 펼쳤을 때 제자리에 있음
    if (n.children.length === 0) return;
    const totalWeight = n.children.reduce((s, c) => s + subtreeWeight(c, memo), 0) || 1;
    let cursor = yCenter - totalWeight / 2;
    const childGap = gapFor(n, n.children.map(getNode), dir);
    n.children.forEach(cid => {
      const w = subtreeWeight(cid, memo);
      placeSubtree(cid, dir, depth + 1, cursor + w / 2, n.x, childGap);
      cursor += w;
    });
  }
  place(right, 1);
  place(left, -1);
  alignShared();

  if (afterDrop) {
    const shift = id => { const n = getNode(id); n.x += keepX; n.y += keepY; n.children.forEach(shift); };
    shift(root.id);
    render();
    persistCurrentProject();
    return;
  }

  // 루트에 연결되지 않은 떠 있는 노드들은 아래쪽에 가로로 나열
  const floating = Object.values(App.current.nodes).filter(n => !n.parentId && n.id !== App.current.rootId);
  // 가지와 겹치지 않도록 화면에 보이는 가지의 맨 아래보다 밑에 둠
  const bottom = Math.max(...Object.values(App.current.nodes)
    .filter(n => !isHiddenByCollapse(n.id) && !floating.some(f => f === n || isDescendant(f.id, n.id)))
    .map(n => n.y));
  floating.forEach((n, i) => {
    const x = (i - (floating.length - 1) / 2) * 200, y = bottom + 100;
    shiftDescendants(n.id, x - n.x, y - n.y);
    n.x = x; n.y = y;
  });

  // 보던 배율 그대로, 기준 노드가 같은 화면 위치에 오도록 이동
  App.pan.x += (anchorX - anchor.x) * App.zoom;
  App.pan.y += (anchorY - anchor.y) * App.zoom;
  render();
  persistCurrentProject();
}

document.getElementById('btn-auto-arrange').addEventListener('click', autoArrange);

// ===================== 렌더링 =====================

const OFFSET = 2000; // 4000x4000 캔버스의 중앙 기준점
const MIN_ZOOM = 0.05, MAX_ZOOM = 2.5;

function render() {
  cleanLinks();
  const nodesLayer = document.getElementById('nodes-layer');
  const linesLayer = document.getElementById('lines-layer');
  nodesLayer.innerHTML = '';
  linesLayer.innerHTML = '';

  const theme = THEMES.find(t => t.id === App.current.theme) || THEMES[0];
  const canvasEl = document.getElementById('canvas-wrap');
  canvasEl.style.backgroundColor = theme.bg;
  canvasEl.style.backgroundImage = `radial-gradient(circle, ${theme.dot || '#e2e4ea'} 1px, transparent 1px)`;
  canvasEl.style.backgroundSize = '22px 22px';

  // 노드를 먼저 그려서 실제 폭을 알아야 연결선이 박스 가장자리에 정확히 닿는다
  Object.values(App.current.nodes).forEach(n => {
    if (isHiddenByCollapse(n.id)) return;
    nodesLayer.appendChild(buildNodeEl(n));
    if (n.children.length > 0) addCollapseBadge(n);
  });

  const { paths, labels, segments } = computeConnectors();
  App.lineSegments = segments;
  // 투명도는 묶음에 줘야 선이 겹친 곳이 진해지지 않음
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('opacity', '0.75');
  linesLayer.appendChild(group);
  paths.forEach(p => {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', p.d);
    path.setAttribute('transform', `translate(${OFFSET}, ${OFFSET})`);
    path.setAttribute('stroke', p.color);
    path.setAttribute('stroke-width', String(p.width));
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('fill', 'none');
    group.appendChild(path);
  });
  labels.forEach(label => nodesLayer.appendChild(buildLineLabel(label)));

  document.getElementById('line-style-select').value = App.current.lineStyle || 'elbow';
  updateZoomTransform();
  updateToolbarForSelection();
}

function elbowPath(x1, y1, x2, y2, bendX, radius) {
  const midX = bendX !== undefined ? bendX : x1 + (x2 - x1) / 2;
  const dy = y2 - y1;
  if (Math.abs(dy) < 1) return `M ${x1} ${y1} L ${x2} ${y2}`;
  const signY = dy > 0 ? 1 : -1;
  const signX1 = midX >= x1 ? 1 : -1;
  const signX2 = x2 >= midX ? 1 : -1;
  const r = Math.min(radius ?? 14, Math.abs(midX - x1), Math.abs(x2 - midX), Math.abs(dy) / 2);
  if (r < 0.5) return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
  const bend1X = midX - r * signX1, bend2X = midX + r * signX2;
  const topY = y1 + r * signY, botY = y2 - r * signY;
  return `M ${x1} ${y1} L ${bend1X} ${y1} Q ${midX} ${y1} ${midX} ${topY} ` +
    `L ${midX} ${botY} Q ${midX} ${y2} ${bend2X} ${y2} L ${x2} ${y2}`;
}

function curvedPath(x1, y1, x2, y2) {
  const mx = x1 + (x2 - x1) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

function connectorPath(x1, y1, x2, y2) {
  return (App.current.lineStyle === 'curved' ? curvedPath : elbowPath)(x1, y1, x2, y2);
}

// ===================== 선 위의 글: 선 제목(부모) / 가지 글(자식) =====================

const LABEL_FONT = '600 12px "Malgun Gothic", "Segoe UI", sans-serif';
const LABEL_LINE_H = 16;
const TITLE_LEAD = 32; // 선 제목이 접기 버튼을 피해 시작하는 위치
const measureCtx = document.createElement('canvas').getContext('2d');

function labelWidth(text) {
  measureCtx.font = LABEL_FONT;
  return Math.ceil(Math.max(...text.split('\n').map(line => measureCtx.measureText(line).width)));
}
function labelHeight(text) { return text ? text.split('\n').length * LABEL_LINE_H : 0; }

// 중심 노드는 좌우 선 제목을 따로 가짐
function titleKey(parent, dir) {
  return parent.id === App.current.rootId && dir < 0 ? 'lineTitleLeft' : 'lineTitle';
}

function labelSpace(parent, kids, dir) {
  const title = parent[titleKey(parent, dir)];
  return {
    arm: title ? labelWidth(title) + TITLE_LEAD + 12 : 0,
    tail: Math.max(0, ...kids.map(k => k.edgeLabel ? labelWidth(k.edgeLabel) + 24 : 0))
  };
}

// 자동 정렬 때 부모와 자식 사이를 글이 들어갈 만큼 벌림
function gapFor(parent, kids, dir) {
  const { arm, tail } = labelSpace(parent, kids, dir);
  return arm || tail ? Math.max(H_GAP, Math.max(34, arm) + tail + 46) : H_GAP;
}

// 연결선과 글의 위치 (화면과 PNG/PDF가 함께 사용)
function computeConnectors() {
  const style = App.current.lineStyle || 'elbow';
  const bracket = style === 'bracket' || style === 'bracket-sharp' || style === 'taper';
  const paths = [], labels = [], segments = [];
  const add = (d, color, width = 2.5) => paths.push({ d, color: color || '#999', width });

  // 여러 부모와 연결된 노드의 선은 마지막에 한데 모아 그림
  const shared = new Map();
  Object.values(App.current.nodes).forEach(n => {
    const g = n.extraParents && !isHiddenByCollapse(n.id) && sharedGeometry(n);
    if (g) shared.set(n.id, g);
  });

  Object.values(App.current.nodes).forEach(parent => {
    if (parent.collapsed || !parent.children.length || isHiddenByCollapse(parent.id)) return;
    const kids = parent.children.map(getNode);
    let groups;
    if (bracket) {
      const split = splitKidsBySide(parent, kids);
      groups = [[split.left, -1], [split.right, 1]];
    } else {
      groups = [[kids.filter(k => k.x < parent.x), -1], [kids.filter(k => k.x >= parent.x), 1]];
    }
    groups.forEach(([group, dir]) => {
      if (!group.length) return;
      const half = measuredHalfWidth(parent.id);
      const x1 = parent.x + dir * (parent.id === App.current.rootId ? half : half * 2);
      const key = titleKey(parent, dir);
      const space = labelSpace(parent, group, dir);
      const labelled = space.arm > 0 || space.tail > 0;
      const trunkX = x1 + dir * (labelled ? Math.max(34, space.arm) : 20);

      const own = group.filter(k => !shared.has(k.id));
      if (!own.length) {
        // 모두 공통 자식이면 아래에서 그림
      } else if (style === 'taper') {
        const tp = bracketChildTaperPaths(parent, own, dir, trunkX);
        tp.trunkPaths.forEach(p => add(p.d, p.color, 6));
        tp.stubPaths.forEach(p => add(p.d, p.color));
      } else if (bracket) {
        bracketChildPaths(parent, own, dir, style === 'bracket-sharp' ? 0 : undefined, trunkX).forEach(p => add(p.d, p.color));
      } else {
        own.forEach(k => {
          if (!labelled) add(connectorPath(x1, parent.y, k.x, k.y), k.bg);
          else if (style === 'curved') {
            const sx = x1 + dir * space.arm, ex = k.x - dir * space.tail;
            const curve = curvedPath(sx, parent.y, ex, k.y).replace(/^M [^C]*/, '');
            add(`M ${x1} ${parent.y} L ${sx} ${parent.y} ${curve} L ${k.x} ${k.y}`, k.bg);
          } else add(elbowPath(x1, parent.y, k.x, k.y, trunkX), k.bg);
        });
      }

      // 우클릭·더블클릭으로 선을 고를 수 있도록 가로·세로 구간을 기록
      group.forEach(k => {
        const bend = shared.has(k.id) ? shared.get(k.id).trunkX : bracket || labelled ? trunkX : (x1 + k.x) / 2;
        segments.push({ id: parent.id, key, x1, y1: parent.y, x2: bend, y2: parent.y });
        segments.push({ id: parent.id, key, x1: bend, y1: parent.y, x2: bend, y2: k.y });
        segments.push({ id: k.id, key: 'edgeLabel', x1: bend, y1: k.y, x2: k.x, y2: k.y });
        if (k.edgeLabel) {
          labels.push({ id: k.id, key: 'edgeLabel', text: k.edgeLabel, x: k.x - dir * (12 + labelWidth(k.edgeLabel) / 2), y: k.y });
        }
      });
      if (parent[key]) {
        labels.push({ id: parent.id, key, text: parent[key], x: x1 + dir * (TITLE_LEAD + labelWidth(parent[key]) / 2), y: parent.y });
      }
    });
  });
  shared.forEach((g, id) => {
    const n = getNode(id);
    if (style === 'curved') g.ends.forEach(e => add(curvedPath(e.x, e.y, n.x, n.y), n.bg));
    else bracketPaths(n.x, n.y, n.bg || '#999', g.ends, style === 'bracket-sharp' ? 0 : 14, g.trunkX).forEach(p => add(p.d, p.color));
  });
  return { paths, labels, segments };
}

function buildLineLabel(label) {
  const el = document.createElement('div');
  el.className = 'mm-line-label';
  el.textContent = label.text;
  el.title = '더블클릭하면 고칠 수 있습니다';
  el.dataset.id = label.id;
  el.dataset.key = label.key;
  el.style.left = (label.x + OFFSET) + 'px';
  el.style.top = (label.y - 3 + OFFSET) + 'px';
  el.addEventListener('pointerdown', e => e.stopPropagation());
  el.addEventListener('dblclick', e => {
    e.stopPropagation();
    if (!el.isContentEditable) editLineText(label.id, label.key);
  });
  el.addEventListener('contextmenu', e => {
    e.preventDefault(); e.stopPropagation();
    const menu = document.getElementById('context-menu');
    menu.innerHTML = '';
    menu.appendChild(cmItem('✏️ 글 고치기', () => editLineText(label.id, label.key)));
    menu.appendChild(cmItem('🗑 글 지우기', () => removeLineText(label.id, label.key), true));
    placeContextMenu(e.clientX, e.clientY);
  });
  return el;
}

function lineTextMenuLabel(key) { return key === 'edgeLabel' ? '✍ 연결선에 글 쓰기' : '🏷 선 제목 쓰기'; }

function findLineAt(x, y) {
  let best = null, bestDist = 12 / App.zoom;
  (App.lineSegments || []).forEach(s => {
    const nx = Math.min(Math.max(x, Math.min(s.x1, s.x2)), Math.max(s.x1, s.x2));
    const ny = Math.min(Math.max(y, Math.min(s.y1, s.y2)), Math.max(s.y1, s.y2));
    const d = Math.hypot(x - nx, y - ny);
    if (d < bestDist) { best = s; bestDist = d; }
  });
  return best;
}

function removeLineText(id, key) {
  snapshot();
  delete getNode(id)[key];
  render();
  autoArrange({ afterDrop: true });
}

function editLineText(id, key) {
  const before = getNode(id)[key] || '';
  const placeholder = key === 'edgeLabel' ? '글' : '제목';
  snapshot();
  if (!before) {
    getNode(id)[key] = placeholder;
    render();
    autoArrange({ afterDrop: true }); // 입력할 자리를 먼저 만듦
  }
  const revert = () => {
    App.current = JSON.parse(App.history.pop());
    render();
    persistCurrentProject();
  };
  setTimeout(() => {
    const el = document.querySelector(`.mm-line-label[data-id="${id}"][data-key="${key}"]`);
    if (!el) { revert(); return; }
    el.contentEditable = 'true';
    el.focus();
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    el.addEventListener('keydown', ev => {
      ev.stopPropagation();
      if (ev.key === 'Enter' && ev.shiftKey) {
        ev.preventDefault();
        document.execCommand('insertLineBreak');
      } else if (ev.key === 'Enter' || ev.key === 'Escape') {
        ev.preventDefault(); el.blur();
      }
    });
    el.addEventListener('blur', () => {
      const text = (el.innerText || el.textContent).trim();
      el.contentEditable = 'false';
      if (text === before || (!before && (!text || text === placeholder))) { revert(); return; }
      if (text) getNode(id)[key] = text; else delete getNode(id)[key];
      render();
      autoArrange({ afterDrop: true });
    }, { once: true });
  }, 0);
}

function splitKidsBySide(parent, kids) {
  const root = getNode(App.current.rootId);
  return {
    left: kids.filter(k => k.x < root.x),
    right: kids.filter(k => k.x >= root.x)
  };
}

function measuredHalfWidth(nodeId) {
  const el = document.querySelector(`.mm-node[data-id="${nodeId}"]`);
  if (el && el.offsetWidth) return el.offsetWidth / 2;
  const n = getNode(nodeId);
  const label = (n && n.icon ? n.icon + ' ' : '') + ((n && n.text) || '');
  return Math.max(25, label.length * ((n && n.fontSize) || 14) * 0.31 + 12);
}


function bracketChildPaths(parent, kids, dir, radius = 14, trunkX) {
  const parentHalf = measuredHalfWidth(parent.id);
  const x1 = parent.id === App.current.rootId ? parent.x + dir * parentHalf : parent.x + dir * parentHalf * 2;

  if (kids.length === 1) {
    return [{ d: elbowPath(x1, parent.y, kids[0].x, kids[0].y, trunkX, radius), color: kids[0].bg }];
  }

  return bracketPaths(x1, parent.y, parent.bg || '#999', kids, radius, trunkX);
}

// 점 (x1, y1) 에서 세로선(trunkX)을 거쳐 여러 끝점으로
function bracketPaths(x1, y1, armColor, kids, radius, trunkX) {
  const ys = [...kids.map(k => k.y), y1];
  const top = Math.min(...ys), bottom = Math.max(...ys);
  if (bottom - top < 1) return kids.map(k => ({ d: `M ${x1} ${y1} L ${k.x} ${k.y}`, color: k.bg || '#999' }));

  // 세로선 끝에 가로선이 하나만 닿으면 그곳이 모서리: 둥글게 꺾음 (선끼리 겹치지 않게 그만큼 세로선을 줄임)
  const corner = (y, toward) => {
    const here = kids.filter(k => Math.abs(k.y - y) < 1);
    const parentHere = Math.abs(y1 - y) < 1;
    if (here.length + (parentHere ? 1 : 0) !== 1) return null;
    const end = parentHere ? x1 : here[0].x;
    const next = Math.min(...ys.map(v => (v - y) * toward).filter(d => d >= 1)); // 다음 갈림길까지 거리
    const r = Math.min(radius, next, Math.abs(end - trunkX), (bottom - top) / 2);
    if (!(r >= 1)) return null;
    const startX = trunkX + Math.sign(end - trunkX) * r;
    return {
      r, kid: here[0],
      path: {
        d: `M ${end} ${y} L ${startX} ${y} Q ${trunkX} ${y} ${trunkX} ${y + toward * r}`,
        color: here[0] ? here[0].bg || '#999' : armColor
      }
    };
  };
  const corners = [corner(top, 1), corner(bottom, -1)];
  const rounded = new Set(corners.filter(Boolean).map(c => c.kid));
  const paths = corners.filter(Boolean).map(c => c.path);
  // 모서리가 아닌 부모 가지(rounded에 undefined가 없을 때)와 자식 가지는 직선
  if (!rounded.has(undefined)) paths.push({ d: `M ${x1} ${y1} L ${trunkX} ${y1}`, color: armColor });
  paths.push({
    d: `M ${trunkX} ${top + (corners[0] ? corners[0].r : 0)} L ${trunkX} ${bottom - (corners[1] ? corners[1].r : 0)}`,
    color: armColor
  });
  kids.filter(k => !rounded.has(k)).forEach(k => paths.push({ d: `M ${trunkX} ${k.y} L ${k.x} ${k.y}`, color: k.bg || '#999' }));
  return paths;
}

function elbowSplit(x1, y1, x2, y2, bendX) {
  const midX = bendX !== undefined ? bendX : x1 + (x2 - x1) / 2;
  const dy = y2 - y1;
  if (Math.abs(dy) < 1) {
    const mid = x1 + (x2 - x1) / 2;
    return { thick: `M ${x1} ${y1} L ${mid} ${y1}`, thin: `M ${mid} ${y1} L ${x2} ${y2}` };
  }
  const signY = dy > 0 ? 1 : -1;
  const signX1 = midX >= x1 ? 1 : -1;
  const signX2 = x2 >= midX ? 1 : -1;
  const r = Math.min(14, Math.abs(midX - x1), Math.abs(x2 - midX), Math.abs(dy) / 2);
  const bend1X = midX - r * signX1, bend2X = midX + r * signX2;
  const topY = y1 + r * signY, botY = y2 - r * signY;
  return {
    thick: `M ${x1} ${y1} L ${bend1X} ${y1} Q ${midX} ${y1} ${midX} ${topY} L ${midX} ${botY}`,
    thin: `M ${midX} ${botY} Q ${midX} ${y2} ${bend2X} ${y2} L ${x2} ${y2}`
  };
}

function bracketChildTaperPaths(parent, kids, dir, trunkX) {
  const parentHalf = measuredHalfWidth(parent.id);
  const x1 = parent.id === App.current.rootId ? parent.x + dir * parentHalf : parent.x + dir * parentHalf * 2;

  if (kids.length === 1) {
    const split = elbowSplit(x1, parent.y, kids[0].x, kids[0].y, trunkX);
    return {
      trunkPaths: [{ d: split.thick, color: parent.bg || '#999' }],
      stubPaths:  [{ d: split.thin,  color: kids[0].bg || '#999' }]
    };
  }

  const ys = kids.map(k => k.y);
  const spineTop = Math.min(...ys, parent.y);
  const spineBot = Math.max(...ys, parent.y);
  const armColor = parent.bg || '#999';

  return {
    trunkPaths: [
      { d: `M ${x1} ${parent.y} L ${trunkX} ${parent.y}`, color: armColor },
      { d: `M ${trunkX} ${spineTop} L ${trunkX} ${spineBot}`, color: armColor }
    ],
    stubPaths: kids.map(k => ({ d: `M ${trunkX} ${k.y} L ${k.x} ${k.y}`, color: k.bg || '#999' }))
  };
}

function isHiddenByCollapse(id) {
  let n = getNode(id);
  while (n.parentId) {
    const p = getNode(n.parentId);
    if (p.collapsed) return true;
    n = p;
  }
  return false;
}

function nodeHorizontalSide(n) {
  if (n.id === App.current.rootId) return 'center';
  const root = getNode(App.current.rootId);
  return n.x < root.x ? 'left' : 'right';
}

function buildNodeEl(n) {
  const el = document.createElement('div');
  el.className = `mm-node shape-${n.shape}` + (App.selectedIds.has(n.id) ? ' selected' : '');
  el.style.left = (n.x + OFFSET) + 'px';
  el.style.top = (n.y + OFFSET) + 'px';
  const side = nodeHorizontalSide(n);
  if (side === 'left') el.classList.add('side-left');
  el.style.transform = side === 'left' ? 'translate(-100%, -50%)' : side === 'right' ? 'translate(0%, -50%)' : 'translate(-50%, -50%)';
  if (n.shape === 'none') {
    el.style.background = 'transparent';
    el.style.borderColor = 'transparent';
    el.style.borderWidth = '0px';
    el.style.color = n.fontColor || n.bg || '#1f2330';
  } else {
    el.style.background = n.bg || '#ffffff';
    el.style.color = n.fontColor || (isDark(n.bg) ? '#fff' : '#1f2330');
    el.style.borderColor = n.borderColor || (n.bg ? 'transparent' : '#c2c5cc');
    el.style.borderWidth = (n.borderWidth ?? 2) + 'px';
  }
  el.style.fontWeight = n.bold ? '700' : '400';
  el.style.fontSize = (n.fontSize || 14) + 'px';
  el.style.fontFamily = n.fontFamily || DEFAULT_FONT;
  el.dataset.id = n.id;

  if (n.image) appendNodeImage(el, n);
  if (n.icon) {
    const ic = document.createElement('span');
    ic.className = 'mm-icon'; ic.textContent = n.icon;
    el.appendChild(ic);
  }
  const span = document.createElement('span');
  span.className = 'mm-text';
  span.textContent = n.text;
  span.style.textAlign = resolveTextAlign(n);
  span.style.flex = '1';
  el.appendChild(span);

  const handle = document.createElement('div');
  handle.className = 'mm-connect-handle';
  handle.title = '드래그하여 다른 노드와 연결 (한 노드를 여러 곳에 연결 가능)';
  el.appendChild(handle);

  attachNodeEvents(el, n.id, span, handle);
  return el;
}

// ===================== 노드 이미지: 크기 조절 / 크게 보기 =====================

const IMG_DEFAULT = 200, IMG_MIN = 40, IMG_MAX = 1200;
const imageSizes = new Map(); // 원본 크기: 알아야 그리는 즉시 노드 크기를 정확히 잴 수 있음

// 자르기는 원본을 그대로 두고 보여 줄 영역만 기록 (원본 크기에 대한 비율)
const FULL_CROP = { x: 0, y: 0, w: 1, h: 1 };

function imageBox(n) {
  const natural = imageSizes.get(n.image);
  if (!natural) return null;
  const crop = n.imageCrop || FULL_CROP;
  const w = natural.w * crop.w, h = natural.h * crop.h;
  const width = n.imageWidth || Math.round(w * Math.min(1, IMG_DEFAULT / w, IMG_DEFAULT / h));
  return { width, height: Math.round(width * h / w) };
}

function loadImageSize(src) {
  if (imageSizes.has(src)) return;
  imageSizes.set(src, null);
  const probe = new Image();
  probe.onload = () => {
    imageSizes.set(src, { w: probe.naturalWidth || IMG_DEFAULT, h: probe.naturalHeight || IMG_DEFAULT });
    // 편집 중인 글이 있으면 다시 그리지 않음 (입력하던 내용이 사라짐)
    if (App.current && !document.querySelector('.mm-text[contenteditable="true"]')) render();
  };
  probe.src = src;
}

function appendNodeImage(el, n) {
  el.classList.add('has-image');
  const row = document.createElement('div'); row.className = 'mm-thumb-row';
  const box = document.createElement('div'); box.className = 'mm-thumb-box';
  const thumb = document.createElement('div');
  thumb.className = 'mm-thumb';
  thumb.title = '두 번 누르면 크게 보기';
  const img = document.createElement('img');
  img.src = n.image; img.draggable = false;
  thumb.appendChild(img);
  const size = imageBox(n);
  if (size) {
    thumb.style.width = size.width + 'px'; thumb.style.height = size.height + 'px';
    const crop = n.imageCrop || FULL_CROP;
    // 비율(%)로 배치해 크기를 조절해도 같은 영역이 보이게 함
    Object.assign(img.style, {
      width: 100 / crop.w + '%', height: 100 / crop.h + '%',
      left: -100 * crop.x / crop.w + '%', top: -100 * crop.y / crop.h + '%'
    });
  } else {
    thumb.classList.add('loading');
    loadImageSize(n.image);
  }

  const cut = document.createElement('button');
  cut.className = 'mm-img-crop';
  cut.textContent = '✂';
  cut.title = '이미지 자르기';
  cut.addEventListener('pointerdown', (e) => e.stopPropagation());
  cut.addEventListener('dblclick', (e) => e.stopPropagation());
  cut.addEventListener('click', (e) => { e.stopPropagation(); selectNode(n.id); openCropper(n.id); });

  const grip = document.createElement('div');
  grip.className = 'mm-img-resize';
  grip.title = '끌어서 이미지 크기 조절';
  grip.addEventListener('pointerdown', (e) => startImageResize(e, n.id, thumb, grip));
  grip.addEventListener('dblclick', (e) => e.stopPropagation());

  box.append(thumb, cut, grip);
  row.appendChild(box);
  el.appendChild(row);
}

function startImageResize(e, id, img, grip) {
  if (e.button !== 0) return;
  e.stopPropagation(); e.preventDefault();
  selectNode(id);
  const n = getNode(id);
  const startX = e.clientX, startY = e.clientY;
  const startW = img.offsetWidth, ratio = img.offsetHeight / img.offsetWidth || 1;
  // 왼쪽 가지의 노드는 왼쪽으로 커지므로 손잡이도 왼쪽 아래에 있고 방향이 반대
  const side = nodeHorizontalSide(n);
  const dir = side === 'left' ? -1 : 1;
  const factor = side === 'center' ? 2 : 1;
  let width = startW;
  grip.setPointerCapture && grip.setPointerCapture(e.pointerId);
  const move = (ev) => {
    const dx = (ev.clientX - startX) * dir * factor / App.zoom;
    const dy = (ev.clientY - startY) / ratio / App.zoom;
    const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    width = Math.round(Math.min(IMG_MAX, Math.max(IMG_MIN, startW + delta)));
    img.style.width = width + 'px';
    img.style.height = Math.round(width * ratio) + 'px';
  };
  const end = () => {
    grip.removeEventListener('pointermove', move);
    grip.removeEventListener('pointerup', end);
    grip.removeEventListener('pointercancel', end);
    if (width !== startW) resizeImage(id, width);
  };
  grip.addEventListener('pointermove', move);
  grip.addEventListener('pointerup', end);
  grip.addEventListener('pointercancel', end);
}

// 크기를 바꾼 뒤 겹치지 않게 간격을 다시 맞춤 (실행취소 한 번으로 함께 되돌아감)
function resizeImage(id, width) {
  const n = getNode(id);
  snapshot();
  if (width) n.imageWidth = width; else delete n.imageWidth;
  rearrangeAfterResize(id);
}

function rearrangeAfterResize(id) {
  render();
  // 개별 노드는 자동 정렬하면 자리를 옮기게 되므로 그대로 둠
  if (id !== App.current.rootId && !isDescendant(App.current.rootId, id)) { persistCurrentProject(); return; }
  const n = getNode(id);
  const x = n.x, y = n.y;
  autoArrange({ afterDrop: true });
  // 크기를 바꾼 노드가 화면에서 제자리에 있도록 이동
  App.pan.x += (x - n.x) * App.zoom;
  App.pan.y += (y - n.y) * App.zoom;
  updateZoomTransform();
}

function removeImage(id) {
  const n = getNode(id);
  snapshot();
  n.image = null;
  delete n.imageWidth;
  delete n.imageCrop;
  rearrangeAfterResize(id);
}

// ---- 이미지 자르기 ----
function openCropper(id) {
  const n = getNode(id);
  if (!n || !n.image || !imageSizes.get(n.image)) return;

  const view = document.createElement('div'); view.id = 'image-cropper';
  const hint = document.createElement('div'); hint.className = 'crop-hint';
  hint.textContent = '남길 부분을 마우스로 끌어 선택하세요';
  const stage = document.createElement('div'); stage.className = 'crop-stage';
  const img = document.createElement('img'); img.src = n.image; img.draggable = false;
  const sel = document.createElement('div'); sel.className = 'crop-sel';
  ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach(dir => {
    const h = document.createElement('div');
    h.className = 'crop-h ' + dir; h.dataset.dir = dir;
    sel.appendChild(h);
  });
  stage.append(img, sel);

  let rect = { ...(n.imageCrop || FULL_CROP) };
  const isFull = r => r.x < 0.005 && r.y < 0.005 && r.w > 0.99 && r.h > 0.99;
  const paint = () => Object.assign(sel.style, {
    left: rect.x * 100 + '%', top: rect.y * 100 + '%', width: rect.w * 100 + '%', height: rect.h * 100 + '%'
  });
  paint();

  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const box = img.getBoundingClientRect();
    const clamp = v => Math.min(1, Math.max(0, v));
    const at = ev => ({ x: clamp((ev.clientX - box.left) / box.width), y: clamp((ev.clientY - box.top) / box.height) });
    const start = at(e), orig = { ...rect };
    const dir = e.target.dataset.dir;
    // 손잡이: 크기 조절 / 선택 영역 안: 이동 / 그 밖(또는 전체가 선택된 상태): 새로 선택
    const moving = !dir && e.target === sel && !isFull(rect);
    const move = (ev) => {
      const p = at(ev);
      if (moving) {
        rect.x = Math.min(1 - orig.w, Math.max(0, orig.x + p.x - start.x));
        rect.y = Math.min(1 - orig.h, Math.max(0, orig.y + p.y - start.y));
      } else {
        let l = orig.x, t = orig.y, r = orig.x + orig.w, b = orig.y + orig.h;
        if (!dir) { l = start.x; t = start.y; r = p.x; b = p.y; }
        else {
          if (dir.includes('w')) l = p.x;
          if (dir.includes('e')) r = p.x;
          if (dir.includes('n')) t = p.y;
          if (dir.includes('s')) b = p.y;
        }
        rect = { x: Math.min(l, r), y: Math.min(t, b), w: Math.abs(r - l), h: Math.abs(b - t) };
      }
      paint();
    };
    const end = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      // 누르기만 했거나 너무 작으면 원래 선택으로
      if (rect.w * box.width < 10 || rect.h * box.height < 10) { rect = orig; paint(); }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  });

  const close = () => { view.remove(); window.removeEventListener('keydown', onKey, true); };
  const apply = () => { close(); cropImage(id, isFull(rect) ? null : rect); };
  const onKey = (e) => {
    e.stopPropagation(); e.preventDefault();
    if (e.key === 'Escape') close();
    else if (e.key === 'Enter') apply();
  };

  const bar = document.createElement('div'); bar.className = 'crop-bar';
  [['원본 전체', () => { rect = { ...FULL_CROP }; paint(); }], ['취소 (Esc)', close], ['자르기 (Enter)', apply]].forEach(([name, onClick]) => {
    const btn = document.createElement('button');
    btn.textContent = name;
    btn.addEventListener('click', onClick);
    bar.appendChild(btn);
  });

  view.append(hint, stage, bar);
  view.addEventListener('click', (e) => e.stopPropagation());
  view.addEventListener('pointerdown', (e) => e.stopPropagation());
  view.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', onKey, true);
  document.body.appendChild(view);
}

function cropImage(id, rect) {
  const n = getNode(id);
  const before = n.imageCrop || FULL_CROP, after = rect || FULL_CROP;
  if (['x', 'y', 'w', 'h'].every(k => Math.abs(before[k] - after[k]) < 0.001)) return;
  const natural = imageSizes.get(n.image), shown = imageBox(n);
  // 남긴 부분은 보던 배율을 유지하되, 너무 작아지면 보이도록 키움 (전보다 커지지는 않음)
  const scale = shown.width / (natural.w * before.w);
  const w = natural.w * after.w * scale, h = natural.h * after.h * scale;
  const oldLong = Math.max(shown.width, shown.height);
  const long = Math.min(oldLong, Math.max(Math.max(w, h), Math.min(IMG_DEFAULT, oldLong)));
  snapshot();
  if (rect) n.imageCrop = { ...rect }; else delete n.imageCrop;
  n.imageWidth = Math.round(Math.max(IMG_MIN, w * long / Math.max(w, h)));
  rearrangeAfterResize(id);
}

function openImageViewer(n) {
  const view = document.createElement('div');
  view.id = 'image-viewer';
  const img = document.createElement('img');
  img.src = n.image;
  if (n.imageCrop) {
    const crop = n.imageCrop, full = new Image();
    full.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(full.naturalWidth * crop.w));
      canvas.height = Math.max(1, Math.round(full.naturalHeight * crop.h));
      canvas.getContext('2d').drawImage(full, full.naturalWidth * crop.x, full.naturalHeight * crop.y,
        full.naturalWidth * crop.w, full.naturalHeight * crop.h, 0, 0, canvas.width, canvas.height);
      img.src = canvas.toDataURL();
    };
    full.src = n.image;
  }
  view.appendChild(img);
  view.title = '눌러서 닫기 (Esc)';
  const close = () => { view.remove(); window.removeEventListener('keydown', onKey, true); };
  // 크게 보는 동안에는 편집 단축키가 동작하지 않게 함
  const onKey = (e) => { e.stopPropagation(); e.preventDefault(); if (e.key === 'Escape') close(); };
  view.addEventListener('click', (e) => { e.stopPropagation(); close(); });
  view.addEventListener('pointerdown', (e) => e.stopPropagation());
  window.addEventListener('keydown', onKey, true);
  document.body.appendChild(view);
}

// 지도 한 개가 통째로 클라우드 문서 하나(최대 1MB)에 저장되므로 큰 이미지는 줄여서 넣음
function shrinkImage(dataUrl) {
  return new Promise((resolve) => {
    if (dataUrl.length < 300000 || dataUrl.startsWith('data:image/gif') || dataUrl.startsWith('data:image/svg')) {
      resolve(dataUrl); return;
    }
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let max = 1600, quality = 0.9, out = dataUrl;
      for (let i = 0; i < 6 && out.length >= 300000; i++) {
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        let next = canvas.toDataURL('image/webp', quality);
        if (!next.startsWith('data:image/webp')) {
          ctx.globalCompositeOperation = 'destination-over';
          ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
          next = canvas.toDataURL('image/jpeg', quality);
        }
        if (next.length < out.length) out = next;
        max = Math.round(max * 0.8); quality -= 0.05;
      }
      resolve(out);
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

// 노드가 화면에 붙은 뒤에 호출해야 실제 너비를 재서 버튼이 노드에 가려지지 않음
function addCollapseBadge(n) {
  const side = nodeHorizontalSide(n);
  const half = measuredHalfWidth(n.id);
  const badge = document.createElement('div');
  badge.className = 'mm-collapse-badge';
  badge.textContent = n.collapsed ? '+' + countDescendants(n.id) : '−';
  badge.title = n.collapsed ? '펼치기' : '접기';
  const badgeX = side === 'left' ? n.x - half * 2 - 18 : side === 'right' ? n.x + half * 2 + 18 : n.x + half + 18;
  badge.style.left = (badgeX + OFFSET) + 'px';
  badge.style.top = (n.y + OFFSET) + 'px';
  badge.addEventListener('pointerdown', (e) => e.stopPropagation());
  badge.addEventListener('click', (e) => {
    e.stopPropagation();
    snapshot();
    n.collapsed = !n.collapsed;
    render();
    persistCurrentProject();
  });
  document.getElementById('nodes-layer').appendChild(badge);
}

function countDescendants(id) {
  let count = 0;
  const stack = [...getNode(id).children];
  while (stack.length) {
    count++;
    const n = getNode(stack.pop());
    stack.push(...n.children);
  }
  return count;
}

function isDark(hex) {
  if (!hex || hex[0] !== '#') return false;
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return (r*299 + g*587 + b*114) / 1000 < 140;
}

function resolveTextAlign(n) {
  if (n.textAlign === 'left' || n.textAlign === 'right') return n.textAlign;
  // 가운데를 직접 고른 값은 'middle' ('center'는 예전 기본값이라 자동으로 취급)
  if (n.textAlign === 'middle' || n.id === App.current.rootId || n.image) return 'center';
  // 'auto', 예전 기본값이던 'center', 또는 미설정 -> 가지 방향에 따라 자동 정렬
  const root = getNode(App.current.rootId);
  return n.x < root.x ? 'right' : 'left';
}

// ===================== 좌표 변환 =====================

function screenToCanvas(clientX, clientY) {
  const rect = document.getElementById('canvas-wrap').getBoundingClientRect();
  const localX = clientX - rect.left;
  const localY = clientY - rect.top;
  return { x: (localX - App.pan.x) / App.zoom, y: (localY - App.pan.y) / App.zoom };
}

// ===================== 노드 상호작용: 선택 / 드래그(이동+연결) / 편집 =====================

let dragState = null;     // 노드 본체 드래그 (이동 + 다른 노드에 드롭하면 연결)
let connectState = null;  // 연결 핸들 드래그 (이동 없이 연결선만 긋기)
let panState = null;
let marqueeState = null;  // 빈 곳 드래그로 여러 노드를 사각형 범위 선택
let longPressTimer = null;
const activePointers = new Map();
let pinchState = null;
let lastTap = { id: null, time: 0 };

function attachNodeEvents(el, id, textEl, handleEl) {
  el.addEventListener('pointerdown', (e) => {
    if (e.target === handleEl) return; // 핸들 자체 리스너가 처리
    e.stopPropagation();
    if (e.button !== 0) return; // 우클릭은 contextmenu에서 처리
    if (e.ctrlKey || e.metaKey) {
      toggleSelectNode(id);
      return;
    }
    // 여러 개를 선택한 상태에서 그중 하나를 끌면 선택한 노드가 함께 움직임
    const grouped = App.selectedIds.size > 1 && App.selectedIds.has(id);
    if (!grouped) selectNode(id);
    if (e.target === textEl && textEl.isContentEditable) return;
    el.setPointerCapture && el.setPointerCapture(e.pointerId);
    dragState = { id, startX: e.clientX, startY: e.clientY, origX: getNode(id).x, origY: getNode(id).y, moved: false };
    if (grouped) dragState.group = dragGroupOrigins();
    if (e.pointerType === 'touch') startLongPress(e, () => openContextMenuForNode(id, e.clientX, e.clientY));
  });
  el.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch' && e.target !== handleEl) {
      const now = Date.now();
      if (lastTap.id === id && now - lastTap.time < 350) { focusNodeText(id, true); lastTap = { id: null, time: 0 }; }
      else lastTap = { id, time: now };
    }
  });
  el.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    // 끌기용 포인터 캡처 때문에 대상이 노드로 잡히므로 누른 위치로 이미지인지 확인
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    if (hit && hit.classList.contains('mm-img-resize')) return;
    if (hit && hit.closest('.mm-thumb')) openImageViewer(getNode(id));
    else focusNodeText(id, true);
  });
  el.addEventListener('contextmenu', (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!(App.selectedIds.size > 1 && App.selectedIds.has(id))) selectNode(id);
    openContextMenuForNode(id, e.clientX, e.clientY);
  });

  handleEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation(); e.preventDefault();
    selectNode(id);
    handleEl.setPointerCapture && handleEl.setPointerCapture(e.pointerId);
    const n = getNode(id);
    connectState = { fromId: id, fromX: n.x, fromY: n.y };
  });
}

let lastPointerPos = { x: 0, y: 0 };

function startLongPress(e, onFire) {
  clearLongPress();
  const sx = e.clientX, sy = e.clientY;
  longPressTimer = setTimeout(() => {
    if (Math.abs(lastPointerPos.x - sx) > 10 || Math.abs(lastPointerPos.y - sy) > 10) return;
    onFire();
  }, 550);
}
function clearLongPress() {
  if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
}

function focusNodeText(id, selectAll) {
  selectNode(id);
  let startHeight = 0;
  setTimeout(() => {
    const el = document.querySelector(`.mm-node[data-id="${id}"] .mm-text`);
    if (!el) return;
    startHeight = el.closest('.mm-node').offsetHeight;
    el.contentEditable = 'true';
    el.focus();
    if (selectAll) {
      const range = document.createRange();
      range.selectNodeContents(el);
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
    }
    el.addEventListener('blur', commitEdit, { once: true });
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' && ev.shiftKey) {
        ev.preventDefault();
        const sel = window.getSelection();
        if (sel.rangeCount) {
          const range = sel.getRangeAt(0);
          range.deleteContents();
          const lineBreak = document.createTextNode('\n');
          range.insertNode(lineBreak);
          range.setStartAfter(lineBreak);
          range.setEndAfter(lineBreak);
          sel.removeAllRanges();
          sel.addRange(range);
        }
        ev.stopPropagation();
        return;
      }
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); el.blur(); }
      if (ev.key === 'Escape') { ev.preventDefault(); el.blur(); }
      ev.stopPropagation();
    });
  }, 0);

  function commitEdit() {
    const el2 = document.querySelector(`.mm-node[data-id="${id}"] .mm-text`);
    if (!el2) return;
    const newText = (el2.innerText || el2.textContent).trim() || '노드';
    el2.contentEditable = 'false';
    if (getNode(id) && getNode(id).text !== newText) {
      snapshot();
      getNode(id).text = newText;
      persistCurrentProject();
    }
    render();
    // 줄바꿈 등으로 노드 높이가 달라졌으면 간격이 일정하도록 다시 정렬 (실행취소 한 번으로 함께 되돌아감)
    const after = document.querySelector(`.mm-node[data-id="${id}"]`);
    if (startHeight && after && Math.abs(after.offsetHeight - startHeight) > 2) autoArrange({ afterDrop: true });
  }
}

function selectNode(id) {
  App.selectedNodeId = id;
  App.selectedIds = new Set([id]);
  applySelectionClasses();
  updateToolbarForSelection();
}

function toggleSelectNode(id) {
  if (App.selectedIds.has(id)) App.selectedIds.delete(id);
  else App.selectedIds.add(id);
  App.selectedNodeId = App.selectedIds.has(id) ? id : (Array.from(App.selectedIds).pop() || null);
  applySelectionClasses();
  updateToolbarForSelection();
}

function clearSelection() {
  App.selectedNodeId = null;
  App.selectedIds = new Set();
  applySelectionClasses();
}

function applySelectionClasses() {
  document.querySelectorAll('.mm-node').forEach(el => el.classList.toggle('selected', App.selectedIds.has(el.dataset.id)));
}

document.addEventListener('pointermove', (e) => {
  lastPointerPos = { x: e.clientX, y: e.clientY };
  if (dragState) {
    dragState.lastX = e.clientX; dragState.lastY = e.clientY;
    const dx = (e.clientX - dragState.startX) / App.zoom;
    const dy = (e.clientY - dragState.startY) / App.zoom;
    if (Math.abs(dx) + Math.abs(dy) > 3) { dragState.moved = true; clearLongPress(); }
    const n = getNode(dragState.id);
    if (!n) return;
    n.x = dragState.origX + dx;
    n.y = dragState.origY + dy;
    if (dragState.group) dragState.group.forEach((o, gid) => { const m = getNode(gid); m.x = o.x + dx; m.y = o.y + dy; });
    render();
    if (dragState.moved && dragState.id !== App.current.rootId) {
      const moving = new Set(dragState.group ? dragState.group.keys() : [dragState.id]);
      moving.forEach(mid => {
        const own = document.querySelector(`.mm-node[data-id="${mid}"]`);
        if (own) own.classList.add('dragging');
      });
      const drop = findDropTarget(moving, e.clientX, e.clientY);
      if (drop) drop.el.classList.add('drop-child');
    }
    return;
  }
  if (connectState) {
    const p = screenToCanvas(e.clientX, e.clientY);
    let layer = document.getElementById('temp-connect-line');
    if (!layer) {
      layer = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      layer.id = 'temp-connect-line';
      layer.setAttribute('stroke', '#2f9e44');
      layer.setAttribute('stroke-width', '2.5');
      layer.setAttribute('stroke-dasharray', '6 4');
      layer.setAttribute('fill', 'none');
      document.getElementById('lines-layer').appendChild(layer);
    }
    layer.setAttribute('d', connectorPath(connectState.fromX + OFFSET, connectState.fromY + OFFSET, p.x + OFFSET, p.y + OFFSET));
    document.querySelectorAll('.mm-node.connect-target').forEach(el => el.classList.remove('connect-target'));
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const targetEl = target && target.closest && target.closest('.mm-node');
    if (targetEl && targetEl.dataset.id !== connectState.fromId) targetEl.classList.add('connect-target');
    return;
  }
  if (panState) {
    App.pan.x = panState.origX + (e.clientX - panState.startX);
    App.pan.y = panState.origY + (e.clientY - panState.startY);
    updateZoomTransform();
    return;
  }
  if (marqueeState) {
    const left = Math.min(e.clientX, marqueeState.startClientX) - marqueeState.wrapRect.left;
    const top = Math.min(e.clientY, marqueeState.startClientY) - marqueeState.wrapRect.top;
    const w = Math.abs(e.clientX - marqueeState.startClientX);
    const h = Math.abs(e.clientY - marqueeState.startClientY);
    marqueeState.rectEl.style.left = left + 'px';
    marqueeState.rectEl.style.top = top + 'px';
    marqueeState.rectEl.style.width = w + 'px';
    marqueeState.rectEl.style.height = h + 'px';
    // CAD 방식: 왼→오른쪽은 완전히 들어온 것만, 오른→왼쪽은 걸친 것까지
    marqueeState.rectEl.classList.toggle('crossing', e.clientX < marqueeState.startClientX);
    marqueeState.lastClientX = e.clientX;
    marqueeState.lastClientY = e.clientY;
    return;
  }
  if (activePointers.has(e.pointerId)) {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (activePointers.size === 2 && pinchState) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const ratio = dist / pinchState.startDist;
      zoomAt(pinchState.startZoom * ratio, (pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2);
    }
  }
});

document.addEventListener('pointerup', (e) => {
  clearLongPress();
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) pinchState = null;

  if (dragState) {
    const { id, moved, origX, origY, group } = dragState;
    dragState = null;
    if (group) {
      if (moved) finishGroupDrag(id, group, e);
      else selectNode(id); // 끌지 않고 클릭만 하면 그 노드만 선택
    } else if (moved) {
      const drop = id !== App.current.rootId ? findDropTarget(new Set([id]), e.clientX, e.clientY) : null;
      const node = getNode(id);
      const newX = node.x, newY = node.y;
      node.x = origX; node.y = origY; // 실행취소가 원래 위치로 돌아가도록
      if (!drop) {
        // 빈 곳에 놓으면 위치만 이동 (접힌 가지는 함께)
        snapshot();
        node.x = newX; node.y = newY;
        if (node.collapsed) shiftDescendants(id, newX - origX, newY - origY);
        render();
        persistCurrentProject();
      } else if (!moveNode(id, drop.id, screenToCanvas(e.clientX, e.clientY))) {
        render(); // 옮길 수 없는 곳이면 제자리로
      }
    }
    return;
  }
  if (connectState) {
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const targetEl = target && target.closest && target.closest('.mm-node');
    document.querySelectorAll('.mm-node.connect-target').forEach(el => el.classList.remove('connect-target'));
    const temp = document.getElementById('temp-connect-line');
    if (temp) temp.remove();
    if (targetEl && targetEl.dataset.id !== connectState.fromId) {
      connectNodes(connectState.fromId, targetEl.dataset.id);
    }
    connectState = null;
    return;
  }
  if (panState) {
    panState = null;
    document.getElementById('canvas-wrap').classList.remove('panning');
  }
  if (marqueeState) {
    const endX = marqueeState.lastClientX ?? marqueeState.startClientX;
    const endY = marqueeState.lastClientY ?? marqueeState.startClientY;
    const { startClientX: sx, startClientY: sy } = marqueeState;
    if (Math.abs(endX - sx) > 3 || Math.abs(endY - sy) > 3) { // 제자리 클릭은 선택하지 않음
      const crossing = endX < sx;
      const left = Math.min(sx, endX), right = Math.max(sx, endX);
      const top = Math.min(sy, endY), bottom = Math.max(sy, endY);
      document.querySelectorAll('#nodes-layer .mm-node').forEach(el => {
        const r = el.getBoundingClientRect();
        const hit = crossing
          ? r.left <= right && r.right >= left && r.top <= bottom && r.bottom >= top
          : r.left >= left && r.right <= right && r.top >= top && r.bottom <= bottom;
        if (hit) {
          App.selectedIds.add(el.dataset.id);
          App.selectedNodeId = el.dataset.id;
        }
      });
    }
    marqueeState.rectEl.remove();
    marqueeState = null;
    applySelectionClasses();
    updateToolbarForSelection();
  }
});

document.addEventListener('pointercancel', (e) => {
  clearLongPress();
  activePointers.delete(e.pointerId);
  pinchState = null;
  dragState = null;
  if (connectState) {
    const temp = document.getElementById('temp-connect-line');
    if (temp) temp.remove();
  }
  connectState = null;
  panState = null;
  if (marqueeState) { marqueeState.rectEl.remove(); marqueeState = null; }
});

// 빈 캔버스: 마우스는 드래그로 범위 선택, 터치는 패닝 + 우클릭/롱프레스로 새 노드 메뉴
const canvasWrap = document.getElementById('canvas-wrap');

// 휠(가운데 버튼)을 누른 채 끌면 노드 위에서도 화면 이동
canvasWrap.addEventListener('pointerdown', (e) => {
  if (e.button !== 1) return;
  e.preventDefault(); e.stopPropagation();
  panState = { startX: e.clientX, startY: e.clientY, origX: App.pan.x, origY: App.pan.y };
  canvasWrap.classList.add('panning');
}, true);
canvasWrap.addEventListener('mousedown', (e) => { if (e.button === 1) e.preventDefault(); }); // 자동 스크롤 방지

canvasWrap.addEventListener('pointerdown', (e) => {
  if (e.target.id !== 'canvas-wrap' && e.target.id !== 'nodes-layer' && e.target.id !== 'lines-layer') return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 2) {
    clearLongPress();
    const pts = Array.from(activePointers.values());
    pinchState = { startDist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), startZoom: App.zoom };
    panState = null;
    canvasWrap.classList.remove('panning');
    return;
  }
  if (e.button !== 0) return;
  if (e.pointerType !== 'touch') {
    if (!e.ctrlKey && !e.metaKey) clearSelection(); // Ctrl을 누르면 기존 선택에 추가
    const wrapRect = canvasWrap.getBoundingClientRect();
    marqueeState = { startClientX: e.clientX, startClientY: e.clientY, wrapRect };
    const rectEl = document.createElement('div');
    rectEl.id = 'marquee-rect';
    canvasWrap.appendChild(rectEl);
    marqueeState.rectEl = rectEl;
    return;
  }
  clearSelection();
  panState = { startX: e.clientX, startY: e.clientY, origX: App.pan.x, origY: App.pan.y };
  canvasWrap.classList.add('panning');
  startLongPress(e, () => {
    const p = screenToCanvas(e.clientX, e.clientY);
    openContextMenuForCanvas(p.x, p.y, e.clientX, e.clientY);
  });
});

canvasWrap.addEventListener('contextmenu', (e) => {
  if (e.target.closest('.mm-node')) return;
  e.preventDefault();
  const p = screenToCanvas(e.clientX, e.clientY);
  openContextMenuForCanvas(p.x, p.y, e.clientX, e.clientY);
});

canvasWrap.addEventListener('dblclick', (e) => {
  if (e.target.closest('.mm-node, .mm-line-label, .mm-collapse-badge')) return;
  const p = screenToCanvas(e.clientX, e.clientY);
  const line = findLineAt(p.x, p.y);
  if (line) editLineText(line.id, line.key);
});

canvasWrap.addEventListener('wheel', (e) => {
  e.preventDefault();
  zoomAt(App.zoom * (e.deltaY > 0 ? 1 / 1.1 : 1.1), e.clientX, e.clientY);
  // 휠 버튼으로 화면을 옮기는 중에 굴려도 화면이 튀지 않도록 기준점 갱신
  if (panState) panState = { startX: e.clientX, startY: e.clientY, origX: App.pan.x, origY: App.pan.y };
}, { passive: false });

// 화면의 (clientX, clientY) 지점을 그 자리에 둔 채 확대/축소
function zoomAt(zoom, clientX, clientY) {
  const rect = canvasWrap.getBoundingClientRect();
  const x = clientX - rect.left, y = clientY - rect.top;
  const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
  App.pan.x = x - (x - App.pan.x) * next / App.zoom;
  App.pan.y = y - (y - App.pan.y) * next / App.zoom;
  App.zoom = next;
  updateZoomTransform();
}

// +/− 버튼: 선택한 노드가 화면에 보이면 그 노드 쪽으로, 아니면 화면 가운데 기준
function zoomByButton(factor) {
  const wrap = canvasWrap.getBoundingClientRect();
  let x = wrap.left + wrap.width / 2, y = wrap.top + wrap.height / 2;
  const el = App.selectedIds.has(App.selectedNodeId)
    && document.querySelector(`.mm-node[data-id="${App.selectedNodeId}"]`);
  if (el) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (cx >= wrap.left && cx <= wrap.right && cy >= wrap.top && cy <= wrap.bottom) { x = cx; y = cy; }
  }
  zoomAt(App.zoom * factor, x, y);
}

function updateZoomTransform() {
  const t = `translate(${App.pan.x}px, ${App.pan.y}px) scale(${App.zoom}) translate(-${OFFSET}px, -${OFFSET}px)`;
  document.getElementById('nodes-layer').style.transform = t;
  document.getElementById('lines-layer').style.transform = t;
  document.getElementById('zoom-level').textContent = Math.round(App.zoom * 100) + '%';
}

function fitView(maxZoom) {
  if (!App.current) return;
  // 접힌 서브트리의 숨겨진 노드는 제외 (이전 위치로 bounding box가 틀어지는 문제 방지)
  const nodes = Object.values(App.current.nodes).filter(n => !isHiddenByCollapse(n.id));
  if (!nodes.length) return;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  nodes.forEach(n => {
    const el = document.querySelector(`.mm-node[data-id="${n.id}"]`);
    const w = el ? el.offsetWidth : 120;
    const h = el ? el.offsetHeight : 40;
    const side = nodeHorizontalSide(n);
    const left  = side === 'left'   ? n.x - w     : side === 'center' ? n.x - w / 2 : n.x;
    const right = side === 'right'  ? n.x + w     : side === 'center' ? n.x + w / 2 : n.x;
    minX = Math.min(minX, left);
    maxX = Math.max(maxX, right);
    minY = Math.min(minY, n.y - h / 2);
    maxY = Math.max(maxY, n.y + h / 2);
  });

  const PAD = 60;
  // pan은 캔버스 영역 기준 좌표
  const wrap = document.getElementById('canvas-wrap');
  const vw = wrap.clientWidth;
  const vh = wrap.clientHeight;
  const contentW = maxX - minX || 1;
  const contentH = maxY - minY || 1;

  const newZoom = Math.min((vw - PAD * 2) / contentW, (vh - PAD * 2) / contentH, typeof maxZoom === 'number' ? maxZoom : MAX_ZOOM);
  App.zoom = Math.max(MIN_ZOOM, newZoom);
  App.pan = {
    x: vw / 2 - App.zoom * (minX + maxX) / 2,
    y: vh / 2 - App.zoom * (minY + maxY) / 2,
  };
  updateZoomTransform();
}

// ===================== 컨텍스트 메뉴 (우클릭 / 롱프레스) =====================

function closeContextMenu() {
  document.getElementById('context-menu').classList.add('hidden');
}

function placeContextMenu(clientX, clientY) {
  const menu = document.getElementById('context-menu');
  menu.classList.remove('hidden');
  const w = menu.offsetWidth, h = menu.offsetHeight;
  menu.style.left = Math.min(clientX, window.innerWidth - w - 8) + 'px';
  menu.style.top = Math.min(clientY, window.innerHeight - h - 8) + 'px';
}

function cmItem(label, onClick, danger) {
  const div = document.createElement('div');
  div.className = 'cm-item' + (danger ? ' danger' : '');
  div.textContent = label;
  div.addEventListener('click', () => { closeContextMenu(); onClick(); });
  return div;
}

function openContextMenuForNode(id, clientX, clientY) {
  const menu = document.getElementById('context-menu');
  menu.innerHTML = '';
  const n = getNode(id);
  const theme = THEMES.find(t => t.id === App.current.theme) || THEMES[0];

  if (App.selectedIds.size > 1 && App.selectedIds.has(id)) {
    const ids = Array.from(App.selectedIds);
    menu.appendChild(cmItem(`🔗 선택한 ${ids.length}개 노드의 공통 자식 추가`, () => addSharedChild(ids, id)));
  }
  menu.appendChild(cmItem('➕ 자식 노드 추가', () => addChildNode(id))).title = '단축키: Tab';
  menu.appendChild(cmItem('➕ 형제 노드 추가', () => addSiblingNode(id))).title = '단축키: Enter';
  menu.appendChild(cmItem('✏️ 이름 바꾸기', () => focusNodeText(id, true))).title = '단축키: F2';
  if (n.children.length > 0) {
    menu.appendChild(cmItem(n.collapsed ? '➕ 펼치기' : '➖ 접기', () => {
      snapshot(); n.collapsed = !n.collapsed; render(); persistCurrentProject();
    }));
  }
  if (n.children.length > 0 && !n.collapsed) {
    if (id === App.current.rootId) {
      [[1, '오른쪽'], [-1, '왼쪽']].forEach(([side, name]) => {
        if (!n.children.some(c => (getNode(c).x < n.x ? -1 : 1) === side)) return;
        menu.appendChild(cmItem(`🏷 선 제목 쓰기 (${name})`, () => editLineText(id, titleKey(n, side))));
      });
    } else {
      menu.appendChild(cmItem(lineTextMenuLabel('lineTitle'), () => editLineText(id, 'lineTitle')));
    }
  }
  if (n.parentId) menu.appendChild(cmItem(lineTextMenuLabel('edgeLabel'), () => editLineText(id, 'edgeLabel')));
  if (n.extraParents?.length) {
    [n.parentId, ...n.extraParents].forEach(pid => {
      const text = getNode(pid).text.replace(/\s+/g, ' ');
      const short = text.length > 14 ? text.slice(0, 14) + '…' : text;
      menu.appendChild(cmItem(`✂ '${short}' 연결 끊기`, () => unlinkParent(id, pid)));
    });
  }
  const sep1 = document.createElement('div'); sep1.className = 'cm-sep'; menu.appendChild(sep1);

  const colorRow = document.createElement('div'); colorRow.className = 'cm-row';
  const noneSw = document.createElement('div'); noneSw.className = 'swatch-none';
  noneSw.textContent = '∅'; noneSw.title = '배경색 없음';
  noneSw.addEventListener('click', () => { closeContextMenu(); snapshot(); n.bg = null; render(); persistCurrentProject(); });
  colorRow.appendChild(noneSw);
  theme.palette.forEach(c => {
    const sw = document.createElement('div'); sw.className = 'swatch'; sw.style.background = c;
    sw.addEventListener('click', () => { closeContextMenu(); snapshot(); n.bg = c; render(); persistCurrentProject(); });
    colorRow.appendChild(sw);
  });
  menu.appendChild(colorRow);

  const alignRow = document.createElement('div'); alignRow.className = 'cm-row';
  const current = ['left', 'middle', 'right'].includes(n.textAlign) ? n.textAlign : 'auto';
  [['left', '왼쪽'], ['middle', '가운데'], ['right', '오른쪽'], ['auto', '자동']].forEach(([value, name]) => {
    const btn = document.createElement('button');
    btn.textContent = name;
    btn.title = `글씨 ${name} 정렬`;
    btn.className = 'cm-align' + (value === current ? ' selected' : '');
    btn.addEventListener('click', () => { closeContextMenu(); snapshot(); n.textAlign = value; render(); persistCurrentProject(); });
    alignRow.appendChild(btn);
  });
  menu.appendChild(alignRow);

  menu.appendChild(cmItem(n.image ? '🖼 이미지 바꾸기' : '🖼 이미지 삽입', () => { App.selectedNodeId = id; document.getElementById('file-image-input').click(); }));
  if (n.image) {
    const sizeRow = document.createElement('div'); sizeRow.className = 'cm-row';
    [[120, '작게'], [240, '보통'], [480, '크게'], [800, '아주 크게']].forEach(([width, name]) => {
      const btn = document.createElement('button');
      btn.textContent = name;
      btn.title = `이미지 너비 ${width}px`;
      btn.className = 'cm-align' + (n.imageWidth === width ? ' selected' : '');
      btn.addEventListener('click', () => { closeContextMenu(); resizeImage(id, width); });
      sizeRow.appendChild(btn);
    });
    menu.appendChild(sizeRow);
    menu.appendChild(cmItem('✂️ 이미지 자르기', () => openCropper(id)));
    menu.appendChild(cmItem('🔍 이미지 크게 보기', () => openImageViewer(n)));
    menu.appendChild(cmItem('🚫 이미지 빼기', () => removeImage(id)));
  }
  menu.appendChild(cmItem('😀 아이콘 삽입', () => { App.selectedNodeId = id; document.getElementById('btn-icon').click(); }));

  const sep2 = document.createElement('div'); sep2.className = 'cm-sep'; menu.appendChild(sep2);
  if (id !== App.current.rootId) {
    menu.appendChild(cmItem('🗑 삭제', () => deleteNode(id), true)).title = '단축키: Delete';
  }
  placeContextMenu(clientX, clientY);
}

function openContextMenuForCanvas(canvasX, canvasY, clientX, clientY) {
  const menu = document.getElementById('context-menu');
  menu.innerHTML = '';
  const line = findLineAt(canvasX, canvasY);
  if (line) menu.appendChild(cmItem(lineTextMenuLabel(line.key), () => editLineText(line.id, line.key)));
  menu.appendChild(cmItem('➕ 새 노드 추가', () => createFloatingNode(canvasX, canvasY)));
  menu.appendChild(cmItem('🧹 전체 자동 정렬', () => autoArrange())).title = '단축키: Ctrl+Q';
  placeContextMenu(clientX, clientY);
}

document.addEventListener('click', (e) => {
  const menu = document.getElementById('context-menu');
  if (!menu.contains(e.target)) closeContextMenu();
});

// ===================== 툴바: 색상/모양/굵기/폰트 =====================

function updateToolbarForSelection() {
  const swatchWrap = document.getElementById('color-swatches');
  swatchWrap.innerHTML = '';
  const theme = THEMES.find(t => t.id === App.current.theme) || THEMES[0];
  theme.palette.forEach(c => {
    const sw = document.createElement('div');
    sw.className = 'swatch';
    sw.style.background = c;
    if (App.selectedNodeId && getNode(App.selectedNodeId)?.bg === c) sw.classList.add('selected');
    sw.addEventListener('click', () => applyToSelected(n => n.bg = c));
    swatchWrap.appendChild(sw);
  });
  const n = App.selectedNodeId ? getNode(App.selectedNodeId) : null;
  document.getElementById('shape-select').value = n ? n.shape : 'rounded';
  document.getElementById('btn-color-none').classList.toggle('selected', !!n && !n.bg);
  document.getElementById('btn-border-none').classList.toggle('selected', !!n && !n.borderColor);
  document.getElementById('border-custom').value = (n && n.borderColor) || '#000000';
  document.getElementById('border-width-select').value = String((n && n.borderWidth) ?? 2);
  document.getElementById('font-family-select').value = (n && n.fontFamily) || DEFAULT_FONT;
  document.getElementById('font-color-custom').value = (n && n.fontColor) || '#1f2330';
  const align = (n && ['left', 'middle', 'right'].includes(n.textAlign)) ? n.textAlign : 'auto';
  document.getElementById('btn-align-auto').classList.toggle('selected', align === 'auto');
  document.getElementById('btn-align-left').classList.toggle('selected', align === 'left');
  document.getElementById('btn-align-right').classList.toggle('selected', align === 'right');
  document.getElementById('btn-align-center').classList.toggle('selected', align === 'middle');
}

function applyToSelected(fn) {
  const ids = App.selectedIds.size ? Array.from(App.selectedIds) : (App.selectedNodeId ? [App.selectedNodeId] : []);
  const valid = ids.filter(id => getNode(id));
  if (!valid.length) return;
  snapshot();
  valid.forEach(id => fn(getNode(id)));
  render();
  persistCurrentProject();
}

document.getElementById('color-custom').addEventListener('input', (e) => {
  applyToSelected(n => n.bg = e.target.value);
});
document.getElementById('btn-color-none').addEventListener('click', () => {
  applyToSelected(n => n.bg = null);
});
document.getElementById('border-custom').addEventListener('input', (e) => {
  applyToSelected(n => n.borderColor = e.target.value);
});
document.getElementById('btn-border-none').addEventListener('click', () => {
  applyToSelected(n => n.borderColor = null);
});
document.getElementById('border-width-select').addEventListener('change', (e) => {
  applyToSelected(n => n.borderWidth = Number(e.target.value));
});
document.getElementById('font-family-select').addEventListener('change', (e) => {
  applyToSelected(n => n.fontFamily = e.target.value);
});
document.getElementById('shape-select').addEventListener('change', (e) => {
  applyToSelected(n => n.shape = e.target.value);
});
document.getElementById('btn-bold').addEventListener('click', () => {
  applyToSelected(n => n.bold = !n.bold);
});
document.getElementById('btn-font-plus').addEventListener('click', () => {
  applyToSelected(n => n.fontSize = Math.min(36, (n.fontSize||14) + 2));
});
document.getElementById('btn-font-minus').addEventListener('click', () => {
  applyToSelected(n => n.fontSize = Math.max(10, (n.fontSize||14) - 2));
});
document.getElementById('btn-align-auto').addEventListener('click', () => {
  applyToSelected(n => n.textAlign = 'auto');
});
document.getElementById('btn-align-left').addEventListener('click', () => {
  applyToSelected(n => n.textAlign = 'left');
});
document.getElementById('btn-align-center').addEventListener('click', () => {
  applyToSelected(n => n.textAlign = 'middle');
});
document.getElementById('btn-align-right').addEventListener('click', () => {
  applyToSelected(n => n.textAlign = 'right');
});
document.getElementById('font-color-custom').addEventListener('input', (e) => {
  applyToSelected(n => n.fontColor = e.target.value);
});
document.getElementById('btn-font-color-reset').addEventListener('click', () => {
  applyToSelected(n => n.fontColor = null);
});

// 글자색 샘플 스와치 생성
(function() {
  const FONT_COLORS = ['#1f2330','#ffffff','#e03131','#2f9e44','#1971c2','#f08c00','#7048e8','#f06595','#495057','#adb5bd'];
  const wrap = document.getElementById('font-color-swatches');
  FONT_COLORS.forEach(c => {
    const sw = document.createElement('div');
    sw.className = 'swatch';
    sw.style.background = c;
    sw.style.border = c === '#ffffff' ? '1px solid #ccc' : '1px solid transparent';
    sw.title = c;
    sw.addEventListener('click', () => {
      applyToSelected(n => n.fontColor = c);
      document.getElementById('font-color-custom').value = c;
    });
    wrap.appendChild(sw);
  });
})();

document.getElementById('btn-icon').addEventListener('click', (e) => {
  const popup = document.getElementById('icon-popup');
  if (!popup.classList.contains('hidden')) { popup.classList.add('hidden'); return; }
  popup.innerHTML = '';
  ICONS.forEach(ic => {
    const span = document.createElement('span');
    span.textContent = ic;
    span.addEventListener('click', () => {
      applyToSelected(n => n.icon = (n.icon === ic ? '' : ic));
      popup.classList.add('hidden');
    });
    popup.appendChild(span);
  });
  const rect = e.target.getBoundingClientRect();
  popup.style.left = Math.min(rect.left, window.innerWidth - 280) + 'px';
  popup.style.top = (rect.bottom + 6) + 'px';
  popup.classList.remove('hidden');
});
document.addEventListener('click', (e) => {
  const popup = document.getElementById('icon-popup');
  if (!popup.contains(e.target) && e.target.id !== 'btn-icon') popup.classList.add('hidden');
});

document.getElementById('file-image-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => shrinkImage(reader.result).then((data) => {
    const probe = new Image();
    probe.onload = () => {
      imageSizes.set(data, { w: probe.naturalWidth || IMG_DEFAULT, h: probe.naturalHeight || IMG_DEFAULT });
      const id = App.selectedNodeId;
      if (!id || !getNode(id)) return;
      applyToSelected(n => { n.image = data; delete n.imageWidth; delete n.imageCrop; });
      rearrangeAfterResize(id);
    };
    probe.onerror = () => alert('이미지를 읽을 수 없습니다.');
    probe.src = data;
  });
  reader.readAsDataURL(file);
  e.target.value = '';
});

document.getElementById('btn-theme').addEventListener('click', (e) => {
  const popup = document.getElementById('theme-popup');
  if (!popup.classList.contains('hidden')) { popup.classList.add('hidden'); return; }
  popup.innerHTML = '';
  THEMES.forEach(t => {
    const card = document.createElement('div');
    card.className = 'theme-card' + (App.current.theme === t.id ? ' selected' : '');
    const swatch = document.createElement('div');
    swatch.className = 'tc-swatch';
    swatch.style.background = t.bg;
    t.palette.slice(0, 5).forEach(c => {
      const dot = document.createElement('div');
      dot.className = 'tc-dot';
      dot.style.background = c;
      swatch.appendChild(dot);
    });
    const name = document.createElement('div');
    name.className = 'tc-name';
    name.textContent = t.name;
    card.appendChild(swatch);
    card.appendChild(name);
    card.addEventListener('click', () => {
      snapshot();
      App.current.theme = t.id;
      render();
      persistCurrentProject();
      popup.classList.add('hidden');
    });
    popup.appendChild(card);
  });
  const rect = e.target.closest('button').getBoundingClientRect();
  popup.style.left = Math.min(rect.left, window.innerWidth - 300) + 'px';
  popup.style.top = (rect.bottom + 6) + 'px';
  popup.classList.remove('hidden');
});
document.addEventListener('click', (e) => {
  const popup = document.getElementById('theme-popup');
  if (!popup.contains(e.target) && e.target.id !== 'btn-theme') popup.classList.add('hidden');
});

document.getElementById('project-name').addEventListener('input', (e) => {
  App.current.name = e.target.value;
});
document.getElementById('project-name').addEventListener('blur', persistCurrentProject);

document.getElementById('line-style-select').addEventListener('change', (e) => {
  snapshot();
  App.current.lineStyle = e.target.value;
  App.current.lineStyleChosen = true;
  localStorage.setItem(LINE_STYLE_KEY, e.target.value);
  render();
  persistCurrentProject();
});

// ===================== 키보드 단축키 =====================

document.addEventListener('keydown', (e) => {
  if (!App.current) return;
  if (document.querySelector('dialog[open]')) return; // 대화창이 열려 있으면 노드를 건드리지 않음
  const active = document.activeElement;
  if (active && active.isContentEditable) return;
  if (active && (active.tagName === 'INPUT' || active.tagName === 'SELECT')) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (e.shiftKey) {
      openSaveAsDialog();
    } else {
      persistCurrentProject(true);
      showToast('저장되었습니다');
    }
    return;
  }
  // Ctrl+X: 전체보기, Ctrl+Q: 자동정렬, Ctrl+C: 복사, Ctrl+V: 붙여넣기 (선택 없어도 동작)
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'x') { e.preventDefault(); fitView(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'q') { e.preventDefault(); autoArrange(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); applyToSelected(n => n.bold = !n.bold); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') { e.preventDefault(); copySelectedNodes(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') { e.preventDefault(); pasteNodes(); return; }

  // 실행취소/다시실행은 선택 없어도 동작
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }

  if (!App.selectedNodeId) return;

  if (e.key === 'Tab') { e.preventDefault(); addChildNode(App.selectedNodeId); }
  else if (e.key === 'Enter') { e.preventDefault(); addSiblingNode(App.selectedNodeId); }
  else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelectedNodes(); }
  else if (e.key === 'F2') { e.preventDefault(); focusNodeText(App.selectedNodeId, true); }
  // 방향키: 연결된 노드 간 이동
  else if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault(); navigateByArrow(App.selectedNodeId, e.key);
  }
});

// ===================== 툴바 버튼 바인딩 =====================

document.getElementById('btn-add-child').addEventListener('click', () => App.selectedNodeId && addChildNode(App.selectedNodeId));
document.getElementById('btn-add-sibling').addEventListener('click', () => App.selectedNodeId && addSiblingNode(App.selectedNodeId));
document.getElementById('btn-delete-node').addEventListener('click', () => deleteSelectedNodes());
document.getElementById('btn-add-floating').addEventListener('click', addStandaloneNode);
document.getElementById('btn-undo').addEventListener('click', undo);
document.getElementById('btn-redo').addEventListener('click', redo);
document.getElementById('btn-home').addEventListener('click', goHome);
const shortcutDialog = document.getElementById('shortcut-dialog');
document.getElementById('btn-shortcuts').addEventListener('click', () => shortcutDialog.showModal());
document.getElementById('btn-shortcuts-close').addEventListener('click', () => shortcutDialog.close());
shortcutDialog.addEventListener('click', (e) => { if (e.target === shortcutDialog) shortcutDialog.close(); }); // 바깥 클릭
document.getElementById('btn-collapse-all').addEventListener('click', collapseAll);
document.getElementById('btn-expand-all').addEventListener('click', expandAll);

document.getElementById('btn-toolbar-more').addEventListener('click', (e) => {
  e.stopPropagation();
  document.getElementById('toolbar-extra').classList.toggle('open');
});
document.addEventListener('click', (e) => {
  const extra = document.getElementById('toolbar-extra');
  const moreBtn = document.getElementById('btn-toolbar-more');
  if (extra.classList.contains('open') && !extra.contains(e.target) && e.target !== moreBtn) {
    extra.classList.remove('open');
  }
});

document.getElementById('btn-zoom-in').addEventListener('click', () => zoomByButton(1.2));
document.getElementById('btn-zoom-out').addEventListener('click', () => zoomByButton(1 / 1.2));
document.getElementById('btn-zoom-reset').addEventListener('click', fitView);

document.getElementById('btn-new-project').addEventListener('click', () => {
  const name = prompt('새 마인드맵 이름을 입력하세요', '새 마인드맵');
  if (name === null) return;
  const p = createNewProject(name);
  p.folderId = App.currentFolderId;
  App.projects[p.id] = p;
  saveAllProjects(App.projects);
  pushProjectToCloud(p);
  openProject(p.id);
});

document.getElementById('btn-new-folder').addEventListener('click', () => {
  const name = prompt('새 폴더 이름을 입력하세요', '새 폴더');
  if (name === null || !name.trim()) return;
  createFolder(name.trim(), App.currentFolderId);
  renderHome();
});

// ===================== JSON 내보내기/가져오기 =====================

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// PC의 저장 위치를 고르는 창을 띄워 저장. 지원하지 않는 브라우저는 다운로드 폴더에 저장
async function saveToPc(ext, mime, makeContent) {
  const filename = `${App.current.name.replace(/[\\/:*?"<>|]/g, '_').trim() || '마인드맵'}.${ext}`;
  let handle = null;
  if (window.showSaveFilePicker) {
    try {
      // id를 주면 브라우저가 마지막으로 고른 폴더를 기억함
      handle = await window.showSaveFilePicker({
        id: 'mindmap-export', suggestedName: filename,
        types: [{ description: `${ext.toUpperCase()} 파일`, accept: { [mime]: ['.' + ext] } }],
      });
    } catch (err) {
      if (err.name === 'AbortError') return; // 사용자가 취소
      console.warn('저장 위치 선택 창을 열 수 없어 다운로드로 저장', err);
    }
  }
  try {
    const content = await makeContent();
    if (!handle) { downloadFile(filename, content, mime); return; }
    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    showToast(`"${handle.name}" 저장 완료`);
  } catch (err) {
    console.error('파일 저장 실패', err);
    showToast('⚠ 파일을 저장하지 못했습니다', true);
  }
}

document.getElementById('btn-export-json').addEventListener('click', () => {
  persistCurrentProject();
  const json = JSON.stringify(App.current, null, 2);
  saveToPc('json', 'application/json', () => json);
});

document.getElementById('btn-save').addEventListener('click', () => {
  persistCurrentProject(true);
  showToast('저장되었습니다');
});

document.getElementById('btn-save-as').addEventListener('click', openSaveAsDialog);

const saveAsDialog = document.getElementById('save-as-dialog');
document.getElementById('save-as-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('save-as-name').value.trim();
  if (!name) return;
  const folderId = document.getElementById('save-as-folder').value || null;
  saveAsDialog.close();
  saveProjectAs(name, folderId);
});
document.getElementById('save-as-cancel').addEventListener('click', () => saveAsDialog.close());
document.getElementById('save-as-new-folder').addEventListener('click', () => {
  const name = prompt('새 폴더 이름을 입력하세요 (선택한 폴더 안에 만들어집니다)', '새 폴더');
  if (name === null || !name.trim()) return;
  const parentId = document.getElementById('save-as-folder').value || null;
  fillSaveFolderSelect(createFolder(name.trim(), parentId).id);
});

document.getElementById('btn-save-sync').addEventListener('click', () => {
  if (!App.current) return;
  const btn = document.getElementById('btn-save-sync');
  btn.disabled = true;
  persistCurrentProject(true).then(() => {
    showToast('☁ 저장 및 동기화 완료');
  }).catch(() => {
    showToast('⚠ 로컬에는 저장됐지만 클라우드 동기화는 실패했습니다 (오프라인일 수 있음)', true);
  }).finally(() => {
    btn.disabled = false;
  });
});

document.getElementById('btn-cloud-pull').addEventListener('click', () => {
  if (!App.current) return;
  pullProjectFromCloud(App.current.id);
});

document.getElementById('btn-cloud-refresh').addEventListener('click', () => {
  pullAllFromCloud();
});

function importProjectFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data.nodes || !data.rootId) throw new Error('형식이 올바르지 않습니다.');
      data.id = uid();
      data.updatedAt = Date.now();
      data.folderId = App.currentFolderId;
      App.projects[data.id] = data;
      saveAllProjects(App.projects);
      pushProjectToCloud(data);
      openProject(data.id);
    } catch (err) {
      alert('파일을 불러오는 중 오류가 발생했습니다: ' + err.message);
    }
  };
  reader.readAsText(file);
}

document.getElementById('file-import-home').addEventListener('change', (e) => {
  const f = e.target.files[0]; if (f) importProjectFile(f);
  e.target.value = '';
});
document.getElementById('file-import-editor').addEventListener('change', (e) => {
  const f = e.target.files[0]; if (f) importProjectFile(f);
  e.target.value = '';
});

// ===================== PNG / PDF 내보내기 =====================

function buildExportSvg() {
  const nodes = Object.values(App.current.nodes).filter(n => !isHiddenByCollapse(n.id));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  nodes.forEach(n => {
    const side = nodeHorizontalSide(n);
    const liveEl = document.querySelector(`.mm-node[data-id="${n.id}"]`);
    const nw = liveEl ? liveEl.offsetWidth : Math.max(60, n.text.length * (n.fontSize||14) * 0.62 + 32);
    const nh = liveEl ? liveEl.offsetHeight : (n.fontSize||14) * 2 + 16;
    const nLeft  = side === 'left' ? n.x - nw : side === 'center' ? n.x - nw/2 : n.x;
    const nRight = side === 'right' ? n.x + nw : side === 'center' ? n.x + nw/2 : n.x;
    if (nLeft  < minX) minX = nLeft;
    if (nRight > maxX) maxX = nRight;
    if (n.y - nh/2 < minY) minY = n.y - nh/2;
    if (n.y + nh/2 > maxY) maxY = n.y + nh/2;
  });
  minX -= 60; maxX += 60; minY -= 60; maxY += 60;
  const w = maxX - minX, h = maxY - minY;

  const theme = THEMES.find(t => t.id === App.current.theme) || THEMES[0];
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`;
  svg += `<rect width="100%" height="100%" fill="${theme.bg}"/>`;

  const { paths, labels } = computeConnectors();
  svg += '<g opacity="0.75">';
  paths.forEach(p => {
    svg += `<path d="${p.d}" transform="translate(${-minX}, ${-minY})" stroke="${p.color}" stroke-width="${p.width}" stroke-linecap="round" fill="none"/>`;
  });
  svg += '</g>';
  // SVG는 줄바꿈을 무시하므로 줄마다 tspan으로 나눔
  const tspans = (text, x, lineH) => text.split('\n')
    .map((line, i) => `<tspan x="${x}" dy="${i ? lineH : 0}">${escapeHtml(line)}</tspan>`).join('');
  labels.forEach(l => {
    const x = l.x - minX, y = l.y - minY - 7 - (l.text.split('\n').length - 1) * LABEL_LINE_H;
    svg += `<text x="${x}" y="${y}" font-size="12" font-weight="600" fill="#1f2330" stroke="${theme.bg}" stroke-width="3" paint-order="stroke" text-anchor="middle" font-family="Malgun Gothic, Segoe UI, sans-serif">${tspans(l.text, x, LABEL_LINE_H)}</text>`;
  });

  nodes.forEach(n => {
    const side = nodeHorizontalSide(n);
    const anchorX = n.x - minX, y = n.y - minY;
    const textColor = n.fontColor || (isDark(n.bg) ? '#fff' : '#1f2330');
    const text = (n.icon ? n.icon + ' ' : '') + n.text;
    const liveEl = document.querySelector(`.mm-node[data-id="${n.id}"]`);
    const approxW = liveEl ? liveEl.offsetWidth : Math.max(50, text.length * (n.fontSize||14) * 0.62 + 24);
    const boxH = liveEl ? liveEl.offsetHeight : 44;
    const rx = n.shape === 'rect' ? 2 : n.shape === 'pill' || n.shape === 'ellipse' ? 22 : 12;
    const noBox = n.shape === 'none';
    const rectLeft = side === 'left' ? anchorX - approxW : side === 'right' ? anchorX : anchorX - approxW / 2;
    const boxCenterX = rectLeft + approxW / 2;
    if (!noBox) {
      const fill = n.bg || 'none';
      const stroke = n.borderColor || (n.bg ? 'none' : '#c2c5cc');
      svg += `<rect x="${rectLeft}" y="${y - boxH / 2}" width="${approxW}" height="${boxH}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2" />`;
    }
    const align = resolveTextAlign(n);
    const anchor = align === 'left' ? 'start' : align === 'right' ? 'end' : 'middle';
    const textX = align === 'left' ? rectLeft + 8 : align === 'right' ? rectLeft + approxW - 8 : boxCenterX;
    const textFill = noBox ? (n.bg || textColor) : textColor;
    const lineH = (n.fontSize || 14) * 1.3;
    let textMidY = y;
    const thumb = n.image && liveEl && imageSizes.get(n.image) && liveEl.querySelector('.mm-thumb');
    if (thumb) {
      // 화면에 보이는 위치 그대로: 테두리 안쪽 기준 좌표를 상자 기준으로 바꿈
      const boxTop = y - boxH / 2;
      const thumbBox = thumb.parentElement;
      const natural = imageSizes.get(n.image), crop = n.imageCrop || FULL_CROP;
      // 안쪽 svg 의 viewBox 로 잘라낸 영역만 보이게 함
      svg += `<svg x="${rectLeft + liveEl.clientLeft + thumbBox.offsetLeft}" y="${boxTop + liveEl.clientTop + thumbBox.offsetTop}" width="${thumb.offsetWidth}" height="${thumb.offsetHeight}" viewBox="${crop.x * natural.w} ${crop.y * natural.h} ${crop.w * natural.w} ${crop.h * natural.h}" preserveAspectRatio="none">` +
        `<image width="${natural.w}" height="${natural.h}" href="${escapeHtml(n.image)}" preserveAspectRatio="none" /></svg>`;
      const span = liveEl.querySelector('.mm-text');
      textMidY = boxTop + liveEl.clientTop + span.offsetTop + span.offsetHeight / 2;
    }
    const firstY = textMidY + 5 - (text.split('\n').length - 1) * lineH / 2;
    svg += `<text x="${textX}" y="${firstY}" font-size="${n.fontSize||14}" font-weight="${n.bold?700:400}" fill="${textFill}" text-anchor="${anchor}" font-family="${(n.fontFamily || DEFAULT_FONT).replace(/'/g, '')}">${tspans(text, textX, lineH)}</text>`;
  });

  svg += '</svg>';
  return { svg, w, h };
}

function renderPngBlob({ svg, w, h }) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w * 2; canvas.height = h * 2;
      const ctx = canvas.getContext('2d');
      ctx.scale(2, 2);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG 변환 실패')), 'image/png');
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('그림을 만들 수 없음')); };
    img.src = url;
  });
}

document.getElementById('btn-export-png').addEventListener('click', () => {
  const drawing = buildExportSvg();
  saveToPc('png', 'image/png', () => renderPngBlob(drawing));
});

document.getElementById('btn-export-pdf').addEventListener('click', () => {
  const { svg } = buildExportSvg();
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>${escapeHtml(App.current.name)}</title>
    <style>body{margin:0;display:flex;justify-content:center;}</style></head><body>${svg}</body></html>`);
  win.document.close();
  setTimeout(() => win.print(), 300);
});

// ===================== 공유 링크 (URL에 데이터 인코딩) =====================

document.getElementById('btn-share').addEventListener('click', async () => {
  persistCurrentProject();
  const json = JSON.stringify(App.current);
  const encoded = btoa(unescape(encodeURIComponent(json)));
  const url = `${location.origin}${location.pathname}#share=${encoded}`;
  try {
    await navigator.clipboard.writeText(url);
    alert('공유 링크가 클립보드에 복사되었습니다.\n\n주의: 이 링크는 같은 페이지를 호스팅(예: GitHub Pages)했을 때만 다른 사람이 열 수 있습니다. 로컬 파일로만 열고 있다면, 대신 "내보내기(JSON)"로 파일을 보내주세요.');
  } catch (e) {
    prompt('아래 링크를 복사하세요:', url);
  }
});

function checkShareHash() {
  const hash = location.hash;
  if (!hash.startsWith('#share=')) return;
  try {
    const encoded = hash.slice(7);
    const json = decodeURIComponent(escape(atob(encoded)));
    const data = JSON.parse(json);
    if (!confirm(`공유된 마인드맵 "${data.name}"을 가져올까요?`)) { history.replaceState(null,'',location.pathname); return; }
    data.id = uid();
    data.updatedAt = Date.now();
    App.projects[data.id] = data;
    saveAllProjects(App.projects);
    history.replaceState(null, '', location.pathname);
    openProject(data.id);
  } catch (e) {
    console.error('공유 링크 파싱 실패', e);
  }
}

// ===================== 초기화 =====================

window.addEventListener('beforeunload', () => { if (App.current) persistCurrentProject(); });
setInterval(() => { if (App.current) persistCurrentProject(); }, 8000);

// 플래너 앱의 "프로젝트 플로우" 페이지에서 #open=projectId 형태로 들어오면 해당 마인드맵을 바로 연다.
let pendingOpenProjectId = null;

function afterAuth() {
  initCloudSync();
  if (location.hash.startsWith('#share=')) {
    checkShareHash();
    return;
  }
  if (location.hash.startsWith('#open=')) {
    const id = decodeURIComponent(location.hash.slice(6));
    history.replaceState(null, '', location.pathname);
    if (App.projects[id]) { openProject(id); return; }
    pendingOpenProjectId = id;
  }
  renderHome();
}

if (!isAuthed()) {
  showLogin();
} else {
  afterAuth();
}
