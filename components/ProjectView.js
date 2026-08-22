(function () {
  const { useMemo } = React;
  const { EditableText, ContentBlock, BlockInserter } = window.__SHAPE__;
  const { uid } = window.__SHAPE__.data;

  function ProjectView({ project, editMode, onBack, onUpdate, onDelete }) {
    if (!project) {
      return React.createElement('div', { className: 'max-w-[1400px] mx-auto px-6 md:px-14 py-24 text-center' },
        React.createElement('p', { className: 'text-ink-mute' }, '项目不存在。'),
        React.createElement('button', {
          className: 'mt-6 font-mono text-xs uppercase tracking-widest text-accent',
          onClick: onBack,
        }, '← 返回首页')
      );
    }

    function updateBlock(blockId, newBlock) {
      const blocks = project.blocks.map(b => b.id === blockId ? newBlock : b);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function deleteBlock(blockId) {
      if (!confirm('删除该内容块?')) return;
      const blocks = project.blocks.filter(b => b.id !== blockId);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function moveBlock(index, direction) {
      const blocks = project.blocks.slice();
      const target = index + direction;
      if (target < 0 || target >= blocks.length) return;
      const [item] = blocks.splice(index, 1);
      blocks.splice(target, 0, item);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function changeSpan(blockId, span) {
      const blocks = project.blocks.map(b => b.id === blockId ? Object.assign({}, b, { span }) : b);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function duplicateBlock(index) {
      const blocks = project.blocks.slice();
      const original = blocks[index];
      const copy = Object.assign({}, original, { id: uid() });
      blocks.splice(index + 1, 0, copy);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function insertBlock(atIndex, type) {
      const blocks = project.blocks.slice();
      const newBlock = type === 'photo'
        ? { id: uid(), type: 'photo', url: '', caption: '', span: 'full' }
        : { id: uid(), type: 'text', style: 'body', content: '', span: 'full' };
      blocks.splice(atIndex, 0, newBlock);
      onUpdate(Object.assign({}, project, { blocks }));
    }

    function updateMeta(patch) {
      onUpdate(Object.assign({}, project, patch));
    }

    return React.createElement('article', { className: 'min-h-screen' },
      // 顶部返回栏
      React.createElement('div', {
        className: `sticky ${editMode ? 'top-[52px]' : 'top-0'} z-30 bg-paper/95 backdrop-blur border-b border-line`,
      },
        React.createElement('div', { className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between' },
          React.createElement('button', {
            className: 'font-display text-[13px] text-ink hover:text-accent transition flex items-center gap-2',
            onClick: onBack,
          }, '← 返回作品集'),
          React.createElement('div', { className: 'font-display text-[13px] text-ink-mute truncate max-w-[50%]' },
            editMode ? '编辑中' : project.title,
          ),
          editMode && React.createElement('button', {
            className: 'font-display text-[13px] text-accent hover:text-ink transition',
            onClick: () => { if (confirm('删除整个项目?')) { onDelete(); onBack(); } },
          }, '删除项目'),
          !editMode && React.createElement('div', { className: 'w-24' }),
        )
      ),

      // Cover / Title
      React.createElement('header', {
        className: 'max-w-[1240px] mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-12 md:pb-16',
      },
        React.createElement('div', { className: 'flex items-baseline gap-3 mb-6' },
          React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
          React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
            '作品 · ',
            React.createElement(EditableText, {
              value: project.year,
              onChange: (v) => updateMeta({ year: v }),
              editMode: editMode,
              as: 'span',
            })
          ),
        ),
        React.createElement('div', { className: 'grid grid-cols-12 gap-6 md:gap-10' },
          React.createElement('div', { className: 'col-span-12 md:col-span-8' },
            React.createElement(EditableText, {
              value: project.title,
              onChange: (v) => updateMeta({ title: v }),
              editMode: editMode,
              className: 'font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.02] tracking-[-0.03em] text-ink block',
              as: 'h1',
            }),
            React.createElement(EditableText, {
              value: project.subtitle,
              onChange: (v) => updateMeta({ subtitle: v }),
              editMode: editMode,
              className: 'mt-3 font-display text-[16px] md:text-[18px] text-ink-mute block',
              as: 'div',
            }),
          ),
          React.createElement('div', { className: 'col-span-12 md:col-span-4' },
            React.createElement('div', { className: 'card p-5 md:p-6 space-y-4' },
              React.createElement('div', null,
                React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-1' }, '角色'),
                React.createElement(EditableText, {
                  value: project.role,
                  onChange: (v) => updateMeta({ role: v }),
                  editMode: editMode,
                  className: 'font-display text-ink text-[14px] block',
                  as: 'div',
                }),
              ),
              React.createElement('div', null,
                React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-1' }, '概述'),
                React.createElement(EditableText, {
                  value: project.summary,
                  onChange: (v) => updateMeta({ summary: v }),
                  editMode: editMode,
                  className: 'font-display text-ink-soft text-[13.5px] leading-[1.8] block',
                  multiline: true,
                  as: 'p',
                }),
              ),
            ),
          )
        )
      ),

      // 内容 blocks
      React.createElement('div', {
        className: 'max-w-[1240px] mx-auto px-6 md:px-10 pb-24',
      },
        React.createElement('div', { className: 'grid grid-cols-12 gap-6 md:gap-x-8 md:gap-y-6' },
          // 起始插入按钮
          editMode && React.createElement(BlockInserter, {
            key: 'start',
            onInsertText: () => insertBlock(0, 'text'),
            onInsertPhoto: () => insertBlock(0, 'photo'),
          }),

          ...(project.blocks || []).flatMap((block, i) => [
            React.createElement(ContentBlock, {
              key: block.id,
              block: block,
              editMode: editMode,
              onUpdate: (nb) => updateBlock(block.id, nb),
              onDelete: () => deleteBlock(block.id),
              onMove: (dir) => moveBlock(i, dir),
              onSpanChange: (span) => changeSpan(block.id, span),
              onDuplicate: () => duplicateBlock(i),
            }),
            editMode && React.createElement(BlockInserter, {
              key: `ins-${block.id}`,
              onInsertText: () => insertBlock(i + 1, 'text'),
              onInsertPhoto: () => insertBlock(i + 1, 'photo'),
            }),
          ]).filter(Boolean)
        ),

        // 空状态
        (!project.blocks || project.blocks.length === 0) && !editMode &&
          React.createElement('div', { className: 'text-center py-24 text-ink-mute' }, '暂无内容'),
      )
    );
  }

  window.__SHAPE__.ProjectView = ProjectView;
})();
