(function () {
  const { useState, useEffect } = React;
  const { EDIT_PASSWORD } = window.__SHAPE__.data;

  // 编辑模式下的顶部 sticky 工具栏
  function EditTopBar({ onExitEdit, onSave, onReset, saved, hasUnsaved }) {
    return React.createElement('div', {
      className: 'sticky top-0 z-40 bg-ink text-paper border-b border-accent/40',
    },
      React.createElement('div', {
        className: 'max-w-[1400px] mx-auto px-6 md:px-14 py-3 flex items-center justify-between gap-4 flex-wrap',
      },
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('span', { className: 'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest' },
            React.createElement('span', { className: 'w-2 h-2 rounded-full bg-accent animate-pulse' }),
            '编辑模式 · Edit Mode'
          ),
          React.createElement('span', { className: 'font-mono text-xs text-paper/50 hidden md:inline' },
            '点击文字直接改 · 悬停内容块出现工具栏 · 项目内可增减图文'
          ),
        ),
        React.createElement('div', { className: 'flex items-center gap-2 flex-wrap' },
          saved && React.createElement('span', { className: 'font-mono text-xs text-accent-soft' }, '✓ 已保存'),
          hasUnsaved && !saved && React.createElement('span', { className: 'font-mono text-xs text-accent' }, '● 未保存'),
          React.createElement('button', {
            className: 'font-mono text-xs uppercase tracking-widest px-3 py-1.5 border border-paper/30 hover:bg-paper hover:text-ink transition',
            onClick: onReset,
          }, '重置'),
          React.createElement('button', {
            className: 'font-mono text-xs uppercase tracking-widest px-4 py-1.5 bg-accent text-paper hover:bg-paper hover:text-ink transition',
            onClick: onSave,
          }, '保存 · Save'),
          React.createElement('button', {
            className: 'font-mono text-xs uppercase tracking-widest px-4 py-1.5 border border-paper/30 hover:bg-paper hover:text-ink transition',
            onClick: onExitEdit,
          }, '退出编辑'),
        )
      )
    );
  }

  // 未编辑状态下的入口按钮 — 极简图标按钮
  function EditEntryButton({ onRequestEdit }) {
    return React.createElement('button', {
      onClick: onRequestEdit,
      title: '编辑',
      'aria-label': '编辑',
      className: 'inline-flex items-center justify-center w-8 h-8 rounded-full text-ink-faint hover:text-ink transition',
    },
      React.createElement('svg', {
        width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round',
      },
        React.createElement('path', { d: 'M12 20h9' }),
        React.createElement('path', { d: 'M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z' }),
      ),
    );
  }

  // 密码弹窗
  function PasswordModal({ onCancel, onSubmit }) {
    const [pwd, setPwd] = useState('');
    const [localError, setLocalError] = useState('');

    function submit(e) {
      if (e) e.preventDefault();
      if (pwd === EDIT_PASSWORD) {
        setLocalError('');
        onSubmit();
      } else {
        setLocalError('密码不正确,请重试');
        setPwd('');
      }
    }

    return React.createElement('div', { className: 'modal-backdrop', onClick: onCancel },
      React.createElement('form', {
        className: 'bg-paper w-full max-w-md mx-6 fade-up',
        onClick: (e) => e.stopPropagation(),
        onSubmit: submit,
      },
        React.createElement('div', { className: 'p-8 md:p-10' },
          React.createElement('div', { className: 'font-mono text-xs uppercase tracking-[0.25em] text-accent mb-4' }, '— 编辑访问'),
          React.createElement('h3', { className: 'font-display text-3xl md:text-4xl text-ink leading-tight mb-3' }, '请输入密码'),
          React.createElement('p', { className: 'text-ink-soft text-sm mb-8 leading-relaxed' },
            '仅作品集所有者可进入编辑模式,修改文字、图片、项目和实习经历。'
          ),
          React.createElement('label', { className: 'font-mono text-xs uppercase tracking-widest text-ink-mute block mb-2' }, 'Password'),
          React.createElement('input', {
            type: 'password',
            value: pwd,
            onChange: (e) => { setPwd(e.target.value); setLocalError(''); },
            autoFocus: true,
            placeholder: '••••••••',
            className: 'w-full bg-transparent border-b border-ink py-3 text-lg font-mono tracking-widest text-ink focus:border-accent transition',
          }),
          localError && React.createElement('div', { className: 'mt-3 font-mono text-xs text-accent' }, localError),
          React.createElement('div', { className: 'flex gap-3 mt-10' },
            React.createElement('button', {
              type: 'submit',
              className: 'flex-1 bg-ink text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-accent transition',
            }, '进入编辑'),
            React.createElement('button', {
              type: 'button',
              onClick: onCancel,
              className: 'px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink-mute border border-line hover:text-ink hover:border-ink transition',
            }, '取消'),
          )
        )
      )
    );
  }

  window.__SHAPE__.EditTopBar = EditTopBar;
  window.__SHAPE__.EditEntryButton = EditEntryButton;
  window.__SHAPE__.PasswordModal = PasswordModal;
})();
