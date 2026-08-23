(function () {
  const { useState, useRef, useEffect } = React;
  const { uid } = window.__SHAPE__.data;

  // 可编辑纯文本 (contentEditable)
  function EditableText({ value, onChange, editMode, className, placeholder, multiline, as }) {
    const ref = useRef(null);
    const Tag = as || (multiline ? 'div' : 'span');

    useEffect(() => {
      if (ref.current && ref.current.innerText !== (value || '')) {
        ref.current.innerText = value || '';
      }
    }, [value]);

    if (!editMode) {
      return React.createElement(Tag, {
        className: className,
      }, value || (placeholder ? React.createElement('span', { className: 'text-ink-faint italic' }, placeholder) : ''));
    }

    return React.createElement(Tag, {
      ref: ref,
      contentEditable: true,
      suppressContentEditableWarning: true,
      className: (className || '') + ' focus:outline-none',
      onBlur: (e) => {
        const text = e.currentTarget.innerText;
        if (text !== value) onChange(text);
      },
      onKeyDown: (e) => {
        if (!multiline && e.key === 'Enter') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      },
      'data-placeholder': placeholder || '',
    });
  }

  // 单个可编辑内容块 (文本或图片)
  function ContentBlock({ block, editMode, onUpdate, onDelete, onMove, onSpanChange, onDuplicate }) {
    const { type, span } = block;
    const spanClass = {
      'full': 'col-span-12',
      'half': 'col-span-12 md:col-span-6',
      'third': 'col-span-12 md:col-span-4',
      'twoThirds': 'col-span-12 md:col-span-8',
    }[span] || 'col-span-12';

    return React.createElement('div', {
      className: `editable-block ${spanClass} relative`,
    },
      // 工具栏
      editMode && React.createElement('div', { className: 'block-toolbar' },
        React.createElement('button', { onClick: () => onMove(-1), title: '上移' }, '↑'),
        React.createElement('button', { onClick: () => onMove(1), title: '下移' }, '↓'),
        React.createElement('button', { onClick: () => onSpanChange('full'), title: '全宽', className: span === 'full' ? 'bg-white/20' : '' }, '□'),
        React.createElement('button', { onClick: () => onSpanChange('half'), title: '半宽', className: span === 'half' ? 'bg-white/20' : '' }, '½'),
        React.createElement('button', { onClick: () => onSpanChange('third'), title: '三分', className: span === 'third' ? 'bg-white/20' : '' }, '⅓'),
        React.createElement('button', { onClick: onDuplicate, title: '复制' }, '⧉'),
        React.createElement('button', { onClick: onDelete, className: 'danger', title: '删除' }, '×'),
      ),

      type === 'photo' ? React.createElement(PhotoBlockInner, { block, editMode, onUpdate })
        : type === 'colors' ? React.createElement(ColorsBlockInner, { block, editMode, onUpdate })
        : React.createElement(TextBlockInner, { block, editMode, onUpdate })
    );
  }

  function PhotoBlockInner({ block, editMode, onUpdate }) {
    const [showUrlInput, setShowUrlInput] = useState(false);
    const [urlDraft, setUrlDraft] = useState('');
    const fileInputRef = useRef(null);

    const heightClass = block.height || (block.span === 'full' ? 'h-[520px]' : (block.span === 'third' ? 'h-64' : 'h-96'));

    function handleFileUpload(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        onUpdate(Object.assign({}, block, { url: evt.target.result }));
      };
      reader.readAsDataURL(file);
    }

    return React.createElement('div', { className: 'w-full' },
      block.url
        ? React.createElement('div', { className: 'relative w-full group/photo overflow-hidden rounded-2xl' },
            React.createElement('img', {
              src: block.url,
              alt: block.caption || '',
              className: `w-full ${heightClass} ${block.fit === 'contain' ? 'object-contain' : 'object-cover'} block`,
              onError: (e) => { e.target.style.display = 'none'; }
            }),
            editMode && React.createElement('div', {
              className: 'absolute top-3 left-3 flex gap-2 opacity-0 group-hover/photo:opacity-100 transition',
            },
              React.createElement('button', {
                className: 'bg-ink text-paper px-3 py-1 text-xs font-mono uppercase',
                onClick: () => { setUrlDraft(block.url); setShowUrlInput(true); },
              }, '换图 URL'),
              React.createElement('button', {
                className: 'bg-ink text-paper px-3 py-1 text-xs font-mono uppercase',
                onClick: () => fileInputRef.current && fileInputRef.current.click(),
              }, '本地上传'),
            )
          )
        : React.createElement('div', {
            className: `photo-placeholder w-full ${heightClass} rounded-2xl`,
          },
            editMode ? React.createElement('div', { className: 'flex flex-col items-center gap-3' },
              React.createElement('div', { className: 'text-ink-mute' }, 'IMAGE PLACEHOLDER'),
              React.createElement('div', { className: 'flex gap-2' },
                React.createElement('button', {
                  className: 'bg-ink text-paper px-3 py-1.5 text-xs font-mono uppercase hover:bg-accent transition',
                  onClick: () => { setUrlDraft(''); setShowUrlInput(true); },
                }, '输入图片 URL'),
                React.createElement('button', {
                  className: 'bg-ink text-paper px-3 py-1.5 text-xs font-mono uppercase hover:bg-accent transition',
                  onClick: () => fileInputRef.current && fileInputRef.current.click(),
                }, '本地上传'),
              ),
            ) : React.createElement('span', null, 'NO IMAGE')
          ),

      // 隐藏 file input
      editMode && React.createElement('input', {
        ref: fileInputRef,
        type: 'file',
        accept: 'image/*',
        className: 'hidden',
        onChange: handleFileUpload,
      }),

      // URL 输入弹层
      showUrlInput && React.createElement('div', {
        className: 'mt-3 flex gap-2 items-center bg-paper-soft p-3 rounded-sm',
      },
        React.createElement('input', {
          type: 'text',
          value: urlDraft,
          onChange: (e) => setUrlDraft(e.target.value),
          placeholder: '粘贴图片 URL (支持 https://...)',
          className: 'flex-1 bg-transparent border-b border-ink/30 py-1 text-sm font-mono',
          autoFocus: true,
        }),
        React.createElement('button', {
          className: 'bg-ink text-paper px-3 py-1 text-xs font-mono uppercase',
          onClick: () => {
            onUpdate(Object.assign({}, block, { url: urlDraft.trim() }));
            setShowUrlInput(false);
          },
        }, '应用'),
        React.createElement('button', {
          className: 'text-ink-mute px-2 py-1 text-xs font-mono uppercase',
          onClick: () => setShowUrlInput(false),
        }, '取消'),
      ),

      // 图片说明
      (block.caption || editMode) && React.createElement('div', {
        className: 'mt-3 text-xs font-mono text-ink-mute uppercase tracking-wider',
      },
        React.createElement(EditableText, {
          value: block.caption || '',
          onChange: (v) => onUpdate(Object.assign({}, block, { caption: v })),
          editMode: editMode,
          placeholder: editMode ? 'FIG · 图片说明 (可选)' : '',
          as: 'span',
        })
      ),
    );
  }

  function ColorsBlockInner({ block }) {
    const colors = block.colors || [];
    return React.createElement('div', { className: 'w-full' },
      React.createElement('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-4' },
        colors.map(function (c, i) {
          return React.createElement('div', { key: i, className: 'card-soft overflow-hidden' },
            React.createElement('div', { className: 'h-28', style: { background: c.hex } }),
            React.createElement('div', { className: 'p-4' },
              React.createElement('div', { className: 'font-display text-[13px] text-ink' }, c.name),
              React.createElement('div', { className: 'font-mono text-[11px] text-ink-mute mt-1 uppercase tracking-wider' }, c.hex)
            )
          );
        })
      )
    );
  }

  function TextBlockInner({ block, editMode, onUpdate }) {
    const style = block.style || 'body';

    const styleClasses = {
      heading: 'font-display font-bold text-2xl md:text-3xl text-ink leading-[1.15] tracking-[-0.02em]',
      body: 'font-display text-[15px] text-ink-soft leading-[1.85]',
      quote: 'font-serif-cn text-xl md:text-2xl text-ink leading-[1.55] pl-6 border-l-2 border-accent',
      caption: 'font-display text-[12px] text-ink-mute uppercase tracking-[0.16em]',
    };

    return React.createElement('div', { className: 'w-full py-2' },
      editMode && React.createElement('div', { className: 'flex gap-1 mb-2 opacity-60' },
        ['body', 'heading', 'quote', 'caption'].map(s =>
          React.createElement('button', {
            key: s,
            className: `text-[10px] font-mono uppercase px-2 py-0.5 border ${style === s ? 'bg-ink text-paper border-ink' : 'border-line text-ink-mute hover:border-ink'}`,
            onClick: () => onUpdate(Object.assign({}, block, { style: s })),
          }, s)
        )
      ),
      React.createElement(EditableText, {
        value: block.content || '',
        onChange: (v) => onUpdate(Object.assign({}, block, { content: v })),
        editMode: editMode,
        className: styleClasses[style] || styleClasses.body,
        placeholder: editMode ? '在此输入文字...' : '',
        multiline: true,
        as: 'div',
      }),
    );
  }

  // 在两个 block 之间的插入按钮
  function BlockInserter({ onInsertText, onInsertPhoto }) {
    const [open, setOpen] = useState(false);
    return React.createElement('div', {
      className: 'col-span-12 flex justify-center py-2 group',
    },
      !open
        ? React.createElement('button', {
            className: 'text-ink-mute hover:text-accent text-xs font-mono uppercase tracking-widest opacity-40 hover:opacity-100 transition',
            onClick: () => setOpen(true),
          }, '+ 在此插入')
        : React.createElement('div', { className: 'flex gap-2 items-center bg-paper-soft px-3 py-1.5 rounded-sm' },
            React.createElement('span', { className: 'text-xs font-mono text-ink-mute' }, '插入:'),
            React.createElement('button', {
              className: 'text-xs font-mono uppercase px-2 py-1 bg-ink text-paper hover:bg-accent transition',
              onClick: () => { onInsertText(); setOpen(false); },
            }, '文字'),
            React.createElement('button', {
              className: 'text-xs font-mono uppercase px-2 py-1 bg-ink text-paper hover:bg-accent transition',
              onClick: () => { onInsertPhoto(); setOpen(false); },
            }, '图片'),
            React.createElement('button', {
              className: 'text-xs font-mono text-ink-mute px-2 py-1',
              onClick: () => setOpen(false),
            }, '取消'),
          )
    );
  }

  window.__SHAPE__.EditableText = EditableText;
  window.__SHAPE__.ContentBlock = ContentBlock;
  window.__SHAPE__.BlockInserter = BlockInserter;
})();
