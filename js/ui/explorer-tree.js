'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7B. UI: EXPLORER TREE & INSERT POPOVER ==================== */
window.LuauQuest.ExplorerTree = (function () {
  const { escapeHtml } = window.LuauQuest.Security;
  const Cat = window.LuauQuest.ExplorerCatalog;

  function create(container, cfg) {
    const { allowAddObjects = false, getNodes, getSession, getSelectedPath, onSelect, onMutate } = cfg;
    let searchQuery = '';
    let hideEmptyServices = true;
    let insertTarget = { path: 'Workspace', className: 'Workspace' };
    const collapsedPaths = new Set();

    container.innerHTML = `
      <div class="studio-pane-head">
        <span>🌳 Explorer</span>
        <div class="exp-head-actions">
          <button type="button" id="exp-toggle-empty" class="exp-mini-btn" title="إظهار أو إخفاء الخدمات الفارغة">عرض الكل</button>
          <button type="button" id="exp-expand-all" class="exp-mini-btn" title="فتح أو طيّ الكل">⊞</button>
        </div>
      </div>
      <div class="exp-search-bar">
        <input type="text" id="exp-search" class="exp-search-input" placeholder="🔍 ابحث في Explorer (Filter)..." autocomplete="off" />
      </div>
      <div class="explorer-tree" id="exp-tree"></div>
      <div class="insert-popover hidden" id="insert-popover">
        <div class="insert-pop-head">
          <span id="insert-pop-title">+ إضافة كائن</span>
          <button type="button" id="insert-pop-close" class="exp-mini-btn">✕</button>
        </div>
        <input type="text" id="insert-pop-search" class="exp-search-input" placeholder="ابحث (Script, Part, Frame, Sound)..." autocomplete="off" />
        <div class="insert-pop-list" id="insert-pop-list"></div>
      </div>
    `;

    const treeEl = container.querySelector('#exp-tree');
    const searchInput = container.querySelector('#exp-search');
    const toggleEmptyBtn = container.querySelector('#exp-toggle-empty');
    const expandAllBtn = container.querySelector('#exp-expand-all');
    const popEl = container.querySelector('#insert-popover');
    const popTitle = container.querySelector('#insert-pop-title');
    const popSearch = container.querySelector('#insert-pop-search');
    const popList = container.querySelector('#insert-pop-list');

    function openInsertPopover(parentPath, parentClass) {
      insertTarget = { path: parentPath, className: parentClass };
      popTitle.textContent = `+ إضافة داخل ${parentPath.split('.').pop()}`;
      popSearch.value = '';
      popEl.classList.remove('hidden');
      renderInsertList();
      popSearch.focus();
    }

    async function insertObject(className) {
      const nodes = getNodes();
      const parentPath = insertTarget.path;
      const defaultName = Cat.getUniqueName(nodes, parentPath, className);
      const Dlg = window.LuauQuest.Dialogs;
      const input = await Dlg.prompt(`+ إضافة ${className}`, `أدخل اسم الكائن الجديد داخل ${parentPath}:`, defaultName);
      if (input === null) return;
      const cleanName = Cat.sanitizeObjectName(input || defaultName);
      if (!cleanName) { await Dlg.alert('اسم غير صالح', 'الاسم يجب أن يبدأ بحرف إنجليزي أو _ ويحتوي أحرفاً وأرقاماً فقط.'); return; }
      const uniqueName = Cat.getUniqueName(nodes, parentPath, cleanName);
      const newObj = Cat.createDefaultNode(parentPath, className, uniqueName);
      nodes.push(newObj);
      collapsedPaths.delete(parentPath);
      popEl.classList.add('hidden');
      onMutate({ type: 'insert', nodeIdx: nodes.length - 1, path: Cat.getNodePath(newObj), className });
    }

    function renderInsertList() {
      const q = popSearch.value.trim().toLowerCase();
      popList.innerHTML = '';
      const makeChip = (cls) => {
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'insert-item-btn';
        btn.innerHTML = `<span>${Cat.ICONS[cls] || '📄'}</span><span>${escapeHtml(cls)}</span>`;
        btn.onclick = () => insertObject(cls);
        return btn;
      };
      if (!q) {
        const rec = Cat.getRecommendedClasses(insertTarget.path, insertTarget.className);
        const sec = document.createElement('div'); sec.className = 'insert-cat-group';
        sec.innerHTML = `<div class="insert-cat-label">⭐ مقترح هنا</div>`;
        const grid = document.createElement('div'); grid.className = 'insert-grid';
        rec.forEach(cls => grid.appendChild(makeChip(cls)));
        sec.appendChild(grid); popList.appendChild(sec);
      }
      Cat.INSERT_CATEGORIES.forEach(cat => {
        const matched = cat.items.filter(cls => !q || cls.toLowerCase().includes(q));
        if (!matched.length) return;
        const sec = document.createElement('div'); sec.className = 'insert-cat-group';
        sec.innerHTML = `<div class="insert-cat-label">${escapeHtml(cat.label)}</div>`;
        const grid = document.createElement('div'); grid.className = 'insert-grid';
        matched.forEach(cls => grid.appendChild(makeChip(cls)));
        sec.appendChild(grid); popList.appendChild(sec);
      });
      if (!popList.children.length) popList.innerHTML = '<div class="muted" style="padding:8px">لا توجد كائنات مطابقة.</div>';
    }

    const branchMatches = (item, q) => !q || item.name.toLowerCase().includes(q) || item.className.toLowerCase().includes(q) || item.children.some(c => branchMatches(c, q));
    const hasAnyContent = (item) => item.kind === 'user' || item.kind === 'runtime' || item.children.some(hasAnyContent);

    function render() {
      treeEl.innerHTML = '';
      const nodes = getNodes();
      const q = searchQuery.trim().toLowerCase();
      const selPath = getSelectedPath();
      const tree = Cat.buildTree(nodes, getSession());
      toggleEmptyBtn.textContent = hideEmptyServices ? 'عرض كل الخدمات (13)' : 'إخفاء الفارغة';

      function drawItem(item, depth) {
        if (item.kind === 'service' && hideEmptyServices && !q && !item.core && !hasAnyContent(item)) return;
        if (q && !branchMatches(item, q)) return;

        const hasKids = item.children.length > 0;
        const isCollapsed = !q && collapsedPaths.has(item.path);
        const row = document.createElement('div');
        const uNode = item.nodeIdx >= 0 ? nodes[item.nodeIdx] : null;
        const isDisabledScript = Boolean(uNode && uNode.props && (uNode.props.Enabled === false || uNode.props.Disabled === true));
        row.className = `tree-row ${selPath === item.path ? 'selected' : ''} ${item.kind === 'service' ? 'tree-service' : ''} ${isDisabledScript ? 'tree-disabled' : ''}`;
        row.style.paddingLeft = (6 + depth * 14) + 'px';

        const left = document.createElement('span'); left.className = 'tree-row-left';
        const caret = document.createElement('span');
        caret.className = `tree-caret ${hasKids ? '' : 'empty'}`;
        caret.textContent = hasKids ? (isCollapsed ? '▸' : '▾') : '•';
        if (hasKids) {
          caret.onclick = (e) => {
            e.stopPropagation();
            if (collapsedPaths.has(item.path)) collapsedPaths.delete(item.path); else collapsedPaths.add(item.path);
            render();
          };
        }
        const iconSpan = document.createElement('span'); iconSpan.textContent = Cat.ICONS[item.className] || '📄';
        const nameSpan = document.createElement('span'); nameSpan.className = 'tree-name'; nameSpan.textContent = item.name;
        left.append(caret, iconSpan, nameSpan);

        const right = document.createElement('span'); right.className = 'tree-row-right';
        if (item.kind !== 'service') {
          const tag = document.createElement('span'); tag.className = 'tree-cls-tag'; tag.textContent = item.className;
          right.appendChild(tag);
        }

        if (allowAddObjects && item.kind !== 'runtime') {
          const acts = document.createElement('span'); acts.className = 'tree-actions';
          const addB = document.createElement('button'); addB.type = 'button'; addB.className = 'tree-act-btn add'; addB.title = 'إضافة كائن بالداخل (+)'; addB.textContent = '+';
          addB.onclick = (e) => { e.stopPropagation(); openInsertPopover(item.path, item.className); };
          acts.appendChild(addB);

          if (item.kind === 'user') {
            const renB = document.createElement('button'); renB.type = 'button'; renB.className = 'tree-act-btn'; renB.title = 'إعادة تسمية'; renB.textContent = '✏️';
            renB.onclick = async (e) => {
              e.stopPropagation();
              const Dlg = window.LuauQuest.Dialogs;
              const inp = await Dlg.prompt('إعادة تسمية', 'الاسم الجديد (أحرف إنجليزية وأرقام فقط):', item.name);
              if (inp === null) return;
              const clean = Cat.sanitizeObjectName(inp);
              if (!clean) { await Dlg.alert('اسم غير صالح', 'ابدأ بحرف إنجليزي أو _ واستخدم أحرفاً وأرقاماً فقط.'); return; }
              if (!Cat.renameNodeCascade(nodes, item.nodeIdx, clean)) { await Dlg.alert('اسم مكرر', 'يوجد كائن آخر بنفس الاسم في هذا المجلد.'); return; }
              onMutate({ type: 'rename', nodeIdx: item.nodeIdx, path: Cat.getNodePath(nodes[item.nodeIdx]) });
            };
            const dupB = document.createElement('button'); dupB.type = 'button'; dupB.className = 'tree-act-btn'; dupB.title = 'تكرار (Duplicate)'; dupB.textContent = '⧉';
            dupB.onclick = (e) => {
              e.stopPropagation();
              const newIdx = Cat.duplicateNodeSubtree(nodes, item.nodeIdx);
              if (newIdx >= 0) onMutate({ type: 'duplicate', nodeIdx: newIdx, path: Cat.getNodePath(nodes[newIdx]), className: nodes[newIdx].className });
            };
            const delB = document.createElement('button'); delB.type = 'button'; delB.className = 'tree-act-btn del'; delB.title = 'حذف'; delB.textContent = '✕';
            delB.onclick = async (e) => {
              e.stopPropagation();
              const Dlg = window.LuauQuest.Dialogs;
              const d = Cat.countDescendants(nodes, item.nodeIdx);
              const ok = await Dlg.confirm('تأكيد الحذف', d > 0 ? `هل تريد حذف "${item.name}" وجميع أبنائه (${d})؟` : `هل تريد حذف "${item.name}"؟`, true);
              if (!ok) return;
              Cat.deleteNodeSubtree(nodes, item.nodeIdx);
              onMutate({ type: 'delete', path: 'Workspace' });
            };
            acts.append(renB, dupB, delB);
          }
          right.appendChild(acts);
        }

        row.append(left, right);
        row.onclick = () => onSelect(item);
        treeEl.appendChild(row);
        if (hasKids && !isCollapsed) item.children.forEach(c => drawItem(c, depth + 1));
      }

      tree.forEach(svc => drawItem(svc, 0));
      if (!treeEl.children.length) treeEl.innerHTML = '<div class="muted" style="padding:10px;text-align:center">لا توجد عناصر مطابقة للبحث.</div>';
    }

    searchInput.addEventListener('input', () => { searchQuery = searchInput.value; render(); });
    popSearch.addEventListener('input', renderInsertList);
    container.querySelector('#insert-pop-close').onclick = () => popEl.classList.add('hidden');
    toggleEmptyBtn.onclick = () => { hideEmptyServices = !hideEmptyServices; render(); };
    expandAllBtn.onclick = () => {
      if (collapsedPaths.size > 0) collapsedPaths.clear();
      else Cat.SERVICES.forEach(s => collapsedPaths.add(s.path));
      render();
    };

    return { render, resetView: () => { collapsedPaths.clear(); popEl.classList.add('hidden'); render(); } };
  }

  return { create };
})();
