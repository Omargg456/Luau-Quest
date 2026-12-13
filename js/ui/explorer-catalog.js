'use strict';
window.LuauQuest = window.LuauQuest || {};

/* ==================== 7A. EXPLORER CATALOG & TREE HELPERS ==================== */
window.LuauQuest.ExplorerCatalog = (function () {
  const SERVICES = [
    { name: 'Workspace', path: 'Workspace', core: true },
    { name: 'Players', path: 'Players', core: true },
    { name: 'Lighting', path: 'Lighting', core: false },
    { name: 'ReplicatedFirst', path: 'ReplicatedFirst', core: false },
    { name: 'ReplicatedStorage', path: 'ReplicatedStorage', core: true },
    { name: 'ServerScriptService', path: 'ServerScriptService', core: true },
    { name: 'ServerStorage', path: 'ServerStorage', core: false },
    { name: 'StarterGui', path: 'StarterGui', core: true },
    { name: 'StarterPack', path: 'StarterPack', core: false },
    {
      name: 'StarterPlayer', path: 'StarterPlayer', core: true,
      sub: [
        { name: 'StarterCharacterScripts', path: 'StarterPlayer.StarterCharacterScripts' },
        { name: 'StarterPlayerScripts', path: 'StarterPlayer.StarterPlayerScripts' }
      ]
    },
    { name: 'Teams', path: 'Teams', core: false },
    { name: 'SoundService', path: 'SoundService', core: false },
    { name: 'TextChatService', path: 'TextChatService', core: false }
  ];

  const ICONS = {
    Workspace: '🌍', Players: '👥', Player: '👤', Lighting: '☀️',
    ReplicatedFirst: '⚡', ReplicatedStorage: '📦', ServerScriptService: '🖥️',
    ServerStorage: '🗄️', StarterGui: '🎨', StarterPack: '🎒',
    StarterPlayer: '🧑', StarterCharacterScripts: '🏃', StarterPlayerScripts: '📂',
    Teams: '🚩', Team: '🏳️', SoundService: '🔊', TextChatService: '💬',
    Script: '📜', LocalScript: '💻', ModuleScript: '🧩',
    RemoteEvent: '📡', RemoteFunction: '🔁', BindableEvent: '🔗',
    Part: '🧱', SpawnLocation: '📍', Model: '🧊', Folder: '📁', Humanoid: '🧍',
    ClickDetector: '🖱️', ProximityPrompt: '⌨️', Attachment: '📌', Tool: '🔧', Sound: '🎵', SoundGroup: '🎚️',
    ScreenGui: '🖼️', SurfaceGui: '🪧', BillboardGui: '🎈', Frame: '⬜', ScrollingFrame: '📜',
    TextButton: '🔘', TextLabel: '🏷️', TextBox: '📝', ImageLabel: '🖼️', ImageButton: '🕹️', VideoFrame: '🎬', ViewportFrame: '🧊', Camera: '📷', WorldModel: '🌐',
    UICorner: '╭', UIStroke: '🔲', UIPadding: '↔️', UIScale: '🔍', UISizeConstraint: '📏', UITextSizeConstraint: '🔠', UIAspectRatioConstraint: '📐', UIListLayout: '☰', UIGridLayout: '⊞', UIPageLayout: '📑', UIGradient: '🌈',
    IntValue: '🔢', NumberValue: '🔢', StringValue: '🔤', BoolValue: '☑️'
  };

  const SCRIPT_CLASSES = ['Script', 'LocalScript', 'ModuleScript'];

  const INSERT_CATEGORIES = [
    { label: 'السكريبتات (Scripts)', items: ['Script', 'LocalScript', 'ModuleScript'] },
    { label: 'التواصل (Remotes)', items: ['RemoteEvent', 'RemoteFunction', 'BindableEvent'] },
    { label: 'العالم والبناء (World)', items: ['Part', 'SpawnLocation', 'Model', 'Folder', 'ClickDetector', 'ProximityPrompt', 'Attachment', 'Tool', 'Sound', 'SoundGroup'] },
    { label: 'الواجهات (GUI & UI)', items: ['ScreenGui', 'SurfaceGui', 'BillboardGui', 'Frame', 'ScrollingFrame', 'TextLabel', 'TextButton', 'TextBox', 'ImageLabel', 'ImageButton', 'VideoFrame', 'ViewportFrame', 'Camera', 'WorldModel', 'UICorner', 'UIStroke', 'UIPadding', 'UIScale', 'UISizeConstraint', 'UITextSizeConstraint', 'UIAspectRatioConstraint', 'UIListLayout', 'UIGridLayout', 'UIPageLayout', 'UIGradient'] },
    { label: 'البيانات والقيم (Values)', items: ['IntValue', 'NumberValue', 'StringValue', 'BoolValue', 'Team'] }
  ];

  function getRecommendedClasses(parentPath, parentClass) {
    if (parentClass === 'Part' || parentClass === 'SpawnLocation') {
      return ['Script', 'SurfaceGui', 'BillboardGui', 'ClickDetector', 'ProximityPrompt', 'Attachment', 'Tool', 'Sound', 'SoundGroup', 'IntValue', 'BoolValue'];
    }
    if (parentClass === 'ScreenGui' || parentClass === 'SurfaceGui' || parentClass === 'BillboardGui' || parentClass === 'Frame' || parentClass === 'ScrollingFrame') {
      return ['Frame', 'TextLabel', 'TextButton', 'TextBox', 'ImageLabel', 'ImageButton', 'VideoFrame', 'ViewportFrame', 'Camera', 'WorldModel', 'LocalScript', 'UICorner', 'UIStroke', 'UIPadding', 'UIScale', 'UISizeConstraint', 'UITextSizeConstraint', 'UIAspectRatioConstraint', 'UIListLayout', 'UIGridLayout', 'UIPageLayout'];
    }
    if (parentClass === 'TextButton' || parentClass === 'TextLabel' || parentClass === 'TextBox') {
      return ['LocalScript', 'UICorner', 'UIStroke', 'UIPadding', 'UIGradient'];
    }
    const root = String(parentPath || '').split('.')[0];
    if (parentPath === 'StarterPlayer.StarterPlayerScripts' || parentPath === 'StarterPlayer.StarterCharacterScripts') {
      return ['LocalScript', 'ModuleScript', 'Folder'];
    }
    const byService = {
      Workspace: ['Part', 'SpawnLocation', 'Model', 'Folder', 'Script'],
      ServerScriptService: ['Script', 'ModuleScript', 'Folder'],
      ServerStorage: ['Folder', 'Part', 'Model', 'ModuleScript'],
      ReplicatedStorage: ['RemoteEvent', 'RemoteFunction', 'ModuleScript', 'Folder', 'BindableEvent'],
      ReplicatedFirst: ['LocalScript', 'ModuleScript', 'ScreenGui'],
      StarterGui: ['ScreenGui', 'LocalScript', 'Frame', 'TextButton', 'TextLabel'],
      StarterPack: ['Tool', 'Folder', 'LocalScript', 'Script'],
      SoundService: ['SoundGroup', 'Sound', 'Folder'],
      Teams: ['Team'],
      Lighting: ['Folder']
    };
    return byService[root] || ['Folder', 'Script', 'LocalScript', 'ModuleScript'];
  }

  function getNodePath(node) {
    return `${node.parentPath}.${node.name}`;
  }

  function normalizeNodes(rawNodes) {
    const out = [];
    function pushNode(spec, parentPath) {
      const pPath = parentPath || spec.parentPath || 'Workspace';
      const clean = {
        parentPath: pPath,
        className: spec.className || 'Folder',
        name: spec.name || spec.className || 'Object'
      };
      if (spec.source !== undefined) clean.source = spec.source;
      if (spec.props && typeof spec.props === 'object') clean.props = JSON.parse(JSON.stringify(spec.props));
      out.push(clean);
      if (Array.isArray(spec.children)) {
        const myPath = `${pPath}.${clean.name}`;
        spec.children.forEach(c => pushNode(c, myPath));
      }
    }
    (rawNodes || []).forEach(n => pushNode(n, n.parentPath));
    return out;
  }

  function getUniqueName(nodes, parentPath, baseName) {
    const siblings = new Set(nodes.filter(n => n.parentPath === parentPath).map(n => n.name));
    if (!siblings.has(baseName)) return baseName;
    let i = 2;
    while (siblings.has(baseName + i)) i++;
    return baseName + i;
  }

  function sanitizeObjectName(raw) {
    const clean = String(raw || '').trim().replace(/[^A-Za-z0-9_]/g, '').slice(0, 32);
    if (!clean || /^\d/.test(clean)) return null;
    return clean;
  }

  function createDefaultNode(parentPath, className, name) {
    const obj = { parentPath, className, name };
    if (className === 'ModuleScript') {
      obj.source = `local ${name} = {}\n\nreturn ${name}`;
    } else if (SCRIPT_CLASSES.includes(className)) {
      obj.source = `-- ${name} (${className})\nprint("${name} started!")`;
    }
    return obj;
  }

  function renameNodeCascade(nodes, idx, newName) {
    const target = nodes[idx];
    if (!target) return false;
    const oldPath = getNodePath(target);
    const newPath = `${target.parentPath}.${newName}`;
    if (oldPath === newPath) return false;
    if (nodes.some((n, i) => i !== idx && n.parentPath === target.parentPath && n.name === newName)) {
      return false;
    }
    target.name = newName;
    const prefix = oldPath + '.';
    nodes.forEach(n => {
      if (n.parentPath === oldPath) n.parentPath = newPath;
      else if (n.parentPath.startsWith(prefix)) n.parentPath = newPath + n.parentPath.slice(oldPath.length);
    });
    return true;
  }

  function duplicateNodeSubtree(nodes, idx) {
    const target = nodes[idx];
    if (!target) return -1;
    const oldPath = getNodePath(target);
    const copyName = getUniqueName(nodes, target.parentPath, target.name);
    const newPath = `${target.parentPath}.${copyName}`;
    const prefix = oldPath + '.';

    const clones = [];
    const rootClone = JSON.parse(JSON.stringify(target));
    rootClone.name = copyName;
    clones.push(rootClone);

    nodes.forEach(n => {
      if (n.parentPath === oldPath || n.parentPath.startsWith(prefix)) {
        const c = JSON.parse(JSON.stringify(n));
        c.parentPath = newPath + c.parentPath.slice(oldPath.length);
        clones.push(c);
      }
    });

    const newIdx = nodes.length;
    nodes.push(...clones);
    return newIdx;
  }

  function deleteNodeSubtree(nodes, idx) {
    const target = nodes[idx];
    if (!target) return 0;
    const oldPath = getNodePath(target);
    const prefix = oldPath + '.';
    let removed = 0;
    for (let i = nodes.length - 1; i >= 0; i--) {
      if (i === idx || nodes[i].parentPath === oldPath || nodes[i].parentPath.startsWith(prefix)) {
        nodes.splice(i, 1);
        removed++;
      }
    }
    return removed;
  }

  function countDescendants(nodes, idx) {
    const target = nodes[idx];
    if (!target) return 0;
    const p = getNodePath(target);
    const prefix = p + '.';
    return nodes.filter(n => n.parentPath === p || n.parentPath.startsWith(prefix)).length;
  }

  function buildTree(nodes, lastSession) {
    const childrenByParent = new Map();
    nodes.forEach((n, idx) => {
      if (!childrenByParent.has(n.parentPath)) childrenByParent.set(n.parentPath, []);
      childrenByParent.get(n.parentPath).push({ node: n, idx });
    });

    function buildUserBranch(parentPath) {
      const list = childrenByParent.get(parentPath) || [];
      return list.map(({ node, idx }) => {
        const fullPath = getNodePath(node);
        return {
          kind: 'user',
          name: node.name,
          className: node.className,
          path: fullPath,
          nodeIdx: idx,
          isScript: SCRIPT_CLASSES.includes(node.className),
          children: buildUserBranch(fullPath)
        };
      });
    }

    function buildLivePlayerBranch(inst, parentPath) {
      const fullPath = `${parentPath}.${inst.Name}`;
      return {
        kind: 'runtime',
        name: inst.Name,
        className: inst.ClassName,
        path: fullPath,
        nodeIdx: -1,
        isScript: false,
        children: (inst._children || []).map(ch => buildLivePlayerBranch(ch, fullPath))
      };
    }

    return SERVICES.map(svc => {
      const subItems = (svc.sub || []).map(sub => ({
        kind: 'container',
        name: sub.name,
        className: sub.name,
        path: sub.path,
        nodeIdx: -1,
        isScript: false,
        children: buildUserBranch(sub.path)
      }));

      const userItems = buildUserBranch(svc.path);
      let runtimeItems = [];
      if (svc.name === 'Players' && lastSession && lastSession.services && lastSession.services.Players) {
        runtimeItems = (lastSession.services.Players._children || []).map(pl => buildLivePlayerBranch(pl, 'Players'));
      }

      return {
        kind: 'service',
        name: svc.name,
        className: svc.name,
        path: svc.path,
        core: svc.core,
        nodeIdx: -1,
        isScript: false,
        children: [...subItems, ...userItems, ...runtimeItems]
      };
    });
  }

  return {
    SERVICES, ICONS, SCRIPT_CLASSES, INSERT_CATEGORIES,
    getRecommendedClasses, getNodePath, normalizeNodes, getUniqueName,
    sanitizeObjectName, createDefaultNode, renameNodeCascade,
    duplicateNodeSubtree, deleteNodeSubtree, countDescendants, buildTree
  };
})();
