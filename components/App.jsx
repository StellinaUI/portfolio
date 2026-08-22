(function () {
  const { useState, useEffect } = React;
  const { loadData, saveData, resetData, uid } = window.__SHAPE__.data;
  const { HomeView, ProjectView, EditTopBar, EditEntryButton, PasswordModal } = window.__SHAPE__;

  function App() {
    const [data, setData] = useState(() => loadData());
    const [editMode, setEditMode] = useState(false);
    const [showPwd, setShowPwd] = useState(false);
    const [activeProjectId, setActiveProjectId] = useState(null);
    const [savedFlash, setSavedFlash] = useState(false);
    const [hasUnsaved, setHasUnsaved] = useState(false);

    // 自动保存 (800ms debounce)
    useEffect(() => {
      if (!hasUnsaved) return;
      const t = setTimeout(() => saveData(data), 800);
      return () => clearTimeout(t);
    }, [data, hasUnsaved]);

    useEffect(() => {
      if (editMode) document.body.classList.add('edit-mode');
      else document.body.classList.remove('edit-mode');
    }, [editMode]);

    function mutate(fn) {
      setData(prev => fn(prev));
      setHasUnsaved(true);
    }

    const updateDesigner = (patch) => mutate(d => ({ ...d, designer: { ...d.designer, ...patch } }));

    const updateProject = (project) => mutate(d => ({
      ...d, projects: d.projects.map(p => p.id === project.id ? project : p),
    }));

    const addProject = () => {
      const newP = {
        id: uid(),
        title: '新项目',
        subtitle: 'New Project',
        year: String(new Date().getFullYear()),
        role: 'Design',
        summary: '简短介绍这个项目的核心概念、你的角色和产出。',
        blocks: [
          { id: uid(), type: 'photo', url: '', caption: '', span: 'full' },
          { id: uid(), type: 'text', style: 'heading', content: '01 · 概念', span: 'full' },
          { id: uid(), type: 'text', style: 'body', content: '在这里展开你的设计思路。', span: 'full' },
        ],
      };
      mutate(d => ({ ...d, projects: [...d.projects, newP] }));
      setActiveProjectId(newP.id);
    };

    const deleteProject = (id) => {
      mutate(d => ({ ...d, projects: d.projects.filter(p => p.id !== id) }));
    };

    const updateIntern = (id, patch) => mutate(d => ({
      ...d, internships: d.internships.map(x => x.id === id ? { ...x, ...patch } : x),
    }));

    const addIntern = () => {
      const item = {
        id: uid(),
        company: '公司/工作室名',
        role: '实习职位',
        period: '2025.xx — 2025.xx',
        location: '城市',
        description: '简短描述你的职责、参与项目和收获。',
      };
      mutate(d => ({ ...d, internships: [...d.internships, item] }));
    };

    const deleteIntern = (id) => {
      mutate(d => ({ ...d, internships: d.internships.filter(x => x.id !== id) }));
    };

    // 编辑控制
    const requestEdit = () => setShowPwd(true);
    const enterEdit = () => { setShowPwd(false); setEditMode(true); };
    const exitEdit = () => {
      if (hasUnsaved) {
        const ok = confirm('还有未保存的修改。确认退出?');
        if (!ok) return;
      }
      setEditMode(false);
    };
    const handleSave = () => {
      saveData(data);
      setHasUnsaved(false);
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 2000);
    };
    const handleReset = () => {
      if (!confirm('重置到默认内容? 你的所有修改将被清空。')) return;
      const fresh = resetData();
      setData(fresh);
      setHasUnsaved(false);
      setSavedFlash(true);
      setTimeout(() => setSavedFlash(false), 2000);
    };

    const openProject = (id) => {
      setActiveProjectId(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const closeProject = () => {
      setActiveProjectId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const activeProject = activeProjectId
      ? data.projects.find(p => p.id === activeProjectId)
      : null;

    // 编辑入口按钮 (放在 Footer 内)
    const editEntry = React.createElement(EditEntryButton, { onRequestEdit: requestEdit });

    return React.createElement(React.Fragment, null,
      // 编辑态顶部工具栏
      editMode && React.createElement(EditTopBar, {
        onExitEdit: exitEdit,
        onSave: handleSave,
        onReset: handleReset,
        saved: savedFlash,
        hasUnsaved: hasUnsaved,
      }),

      // 非编辑态才显示 Nav (避免与 EditTopBar 重叠)
      !editMode && !activeProject && React.createElement(HomeView.Nav, { designer: data.designer }),

      activeProject
        ? React.createElement(ProjectView, {
            project: activeProject,
            editMode: editMode,
            onBack: closeProject,
            onUpdate: updateProject,
            onDelete: () => deleteProject(activeProject.id),
          })
        : React.createElement(React.Fragment, null,
            React.createElement(HomeView.Hero, {
              designer: data.designer,
              projects: data.projects,
              internships: data.internships,
              editMode: editMode,
              onUpdate: updateDesigner,
              onOpenProject: openProject,
            }),
            React.createElement(HomeView.ProjectsGrid, {
              projects: data.projects,
              editMode: editMode,
              onOpenProject: openProject,
              onAddProject: addProject,
              onDeleteProject: deleteProject,
            }),
            React.createElement(HomeView.AboutSection, {
              designer: data.designer,
              editMode: editMode,
              onUpdate: updateDesigner,
            }),
            React.createElement(HomeView.InternshipSection, {
              internships: data.internships,
              editMode: editMode,
              onUpdate: updateIntern,
              onAdd: addIntern,
              onDelete: deleteIntern,
            }),
            React.createElement(HomeView.ContactCTA, {
              designer: data.designer,
              editMode: editMode,
              onUpdate: updateDesigner,
            }),
            React.createElement(HomeView.Footer, {
              designer: data.designer,
              editButton: !editMode ? editEntry : null,
            }),
          ),

      showPwd && React.createElement(PasswordModal, {
        onCancel: () => setShowPwd(false),
        onSubmit: enterEdit,
      }),
    );
  }

  window.__SHAPE__.App = App;
})();
