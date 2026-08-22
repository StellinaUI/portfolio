(function () {
  const { useState } = React;
  const { EditableText } = window.__SHAPE__;
  const { uid } = window.__SHAPE__.data;

  function scrollToSection(hash) {
    return (e) => {
      e.preventDefault();
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  // ─────────────────────────────────────────────
  // NAV — 极简顶栏,圆圈 logo + 中文项 + 状态
  // ─────────────────────────────────────────────
  function Nav({ designer }) {
    const items = [
      { key: 'works', label: '作品', hash: '#works' },
      { key: 'about', label: '关于', hash: '#about' },
      { key: 'internship', label: '经历', hash: '#internship' },
      { key: 'contact', label: '联系', hash: '#contact' },
    ];
    return React.createElement('div', {
      className: 'sticky top-0 z-30 bg-paper/90 backdrop-blur border-b border-line',
    },
      React.createElement('nav', { className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between' },
        React.createElement('div', { className: 'flex items-center gap-8' },
          React.createElement('a', { href: '#top', onClick: scrollToSection('#top'), className: 'flex items-center gap-2.5' },
            React.createElement('span', { className: 'inline-block w-4 h-4 rounded-full border-[1.5px] border-accent' }),
            React.createElement('span', { className: 'font-display font-semibold text-[15px] text-ink' }, designer.name || ''),
          ),
          React.createElement('ul', { className: 'hidden md:flex items-center gap-6' },
            items.map(a =>
              React.createElement('li', { key: a.key },
                React.createElement('a', {
                  href: a.hash,
                  onClick: scrollToSection(a.hash),
                  className: 'font-display text-[14px] text-ink-mute hover:text-ink transition',
                }, a.label)
              )
            ),
          ),
        ),
        React.createElement('div', { className: 'flex items-center gap-4' },
          React.createElement('div', {
            className: 'hidden sm:inline-flex items-center gap-2 font-display text-[12px] text-ink-mute',
          },
            React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse' }),
            '可预约合作',
          ),
          React.createElement('span', {
            className: 'inline-flex items-center justify-center w-8 h-8 rounded-full bg-paper-soft font-display font-medium text-[13px] text-ink',
          }, (designer.name || 'L').slice(0, 1)),
        ),
      )
    );
  }

  // ─────────────────────────────────────────────
  // HERO — 参考图风格:大字号中文主标题 + 左卡片 + 右任务列表
  // ─────────────────────────────────────────────
  function Hero({ designer, projects, editMode, onUpdate, onOpenProject }) {
    const featured = (projects || []).slice(0, 4);

    return React.createElement('section', {
      id: 'top',
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 pt-6 md:pt-10 pb-12 md:pb-16',
    },
      // 顶部日期标签
      React.createElement('div', {
        className: 'font-display text-[13px] tracking-wide text-ink-mute mb-4 md:mb-5 flex items-center gap-3',
      },
        React.createElement(EditableText, {
          value: designer.location,
          onChange: (v) => onUpdate({ location: v }),
          editMode: editMode,
          as: 'span',
          className: 'uppercase tracking-[0.14em]',
        }),
        React.createElement('span', { className: 'text-ink-faint' }, '·'),
        React.createElement(EditableText, {
          value: designer.year,
          onChange: (v) => onUpdate({ year: v }),
          editMode: editMode,
          as: 'span',
          className: 'uppercase tracking-[0.14em]',
        }),
      ),

      // 大字号中文主标题
      React.createElement('div', { className: 'max-w-4xl' },
        React.createElement('h1', {
          className: 'font-display font-bold text-4xl md:text-6xl lg:text-[64px] leading-[1.05] tracking-[-0.03em] text-ink',
        },
          React.createElement(EditableText, {
            value: designer.greeting,
            onChange: (v) => onUpdate({ greeting: v }),
            editMode: editMode,
            as: 'span',
          }),
          React.createElement(EditableText, {
            value: designer.name,
            onChange: (v) => onUpdate({ name: v }),
            editMode: editMode,
            as: 'span',
          }),
          '。',
        ),
        React.createElement(EditableText, {
          value: designer.tagline,
          onChange: (v) => onUpdate({ tagline: v }),
          editMode: editMode,
          className: 'mt-4 md:mt-5 font-display text-[15px] md:text-[17px] text-ink-mute leading-[1.7] max-w-2xl block',
          multiline: true,
          as: 'p',
        }),
      ),

      // 双列:左 Focus 卡片 | 右任务列表卡片
      React.createElement('div', { className: 'mt-6 md:mt-8 grid grid-cols-12 gap-5 md:gap-6' },
        // 左侧 Focus 卡片
        React.createElement('div', { className: 'col-span-12 md:col-span-7' },
          React.createElement('div', { className: 'card p-5 md:p-6' },
            React.createElement('div', { className: 'flex items-center justify-between gap-4 flex-wrap' },
              React.createElement('div', { className: 'flex items-center gap-4' },
                React.createElement('div', {
                  className: 'w-9 h-9 rounded-full bg-accent flex items-center justify-center shrink-0',
                },
                  React.createElement('svg', {
                    width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none',
                    stroke: '#fff', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round',
                  }, React.createElement('polyline', { points: '20 6 9 17 4 12' }))
                ),
                React.createElement('div', null,
                  React.createElement('div', { className: 'font-display text-[12px] uppercase tracking-[0.16em] text-ink-mute' },
                    '当前状态 · Available',
                  ),
                  React.createElement('div', { className: 'mt-1 font-display font-semibold text-[17px] md:text-[18px] text-ink' },
                    React.createElement(EditableText, {
                      value: designer.status,
                      onChange: (v) => onUpdate({ status: v }),
                      editMode: editMode,
                      as: 'span',
                    })
                  ),
                ),
              ),
              React.createElement('a', {
                href: '#works',
                onClick: scrollToSection('#works'),
                className: 'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-white font-display font-medium text-[14px] hover:bg-accent-soft transition group whitespace-nowrap',
              },
                '查看作品',
                React.createElement('span', {
                  className: 'inline-flex transition-transform group-hover:translate-x-0.5',
                }, '↗'),
              ),
            ),
            // 描述行
            React.createElement('div', { className: 'mt-5 pt-5 border-t border-line grid grid-cols-3 gap-4' },
              React.createElement('div', null,
                React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute' }, '身份'),
                React.createElement('div', { className: 'mt-1.5 font-display text-[14px] text-ink' },
                  React.createElement(EditableText, {
                    value: designer.role,
                    onChange: (v) => onUpdate({ role: v }),
                    editMode: editMode,
                    as: 'span',
                  })
                ),
              ),
              React.createElement('div', null,
                React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute' }, '经验'),
                React.createElement('div', { className: 'mt-1.5 font-display text-[14px] text-ink' },
                  React.createElement(EditableText, {
                    value: designer.yearsExp,
                    onChange: (v) => onUpdate({ yearsExp: v }),
                    editMode: editMode,
                    as: 'span',
                  }),
                  ' 年',
                ),
              ),
              React.createElement('div', null,
                React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute' }, '奖项'),
                React.createElement('div', { className: 'mt-1.5 font-display text-[14px] text-ink' },
                  String((designer.recognition || []).length).padStart(2, '0'), ' 项',
                ),
              ),
            ),
          ),

          // 底部 CTA 组
          React.createElement('div', { className: 'mt-5 flex flex-wrap gap-3' },
            React.createElement('a', {
              href: designer.resumeUrl || '#',
              target: '_blank',
              rel: 'noreferrer',
              className: 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-line bg-paper-card text-ink font-display text-[13px] hover:border-accent hover:text-accent transition',
            },
              React.createElement('span', null, '↓'),
              '下载简历',
            ),
            React.createElement('a', {
              href: '#contact',
              onClick: scrollToSection('#contact'),
              className: 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-line bg-paper-card text-ink font-display text-[13px] hover:border-accent hover:text-accent transition',
            },
              React.createElement('span', null, '✉'),
              '发邮件',
            ),
            React.createElement('a', {
              href: '#about',
              onClick: scrollToSection('#about'),
              className: 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-display text-[13px] text-ink-mute hover:text-ink transition',
            },
              '了解我',
              React.createElement('span', null, '→'),
            ),
          ),
        ),

        // 右侧任务列表卡片 — 精选作品
        React.createElement('div', { className: 'col-span-12 md:col-span-5' },
          React.createElement('div', { className: 'card p-5 md:p-6' },
            React.createElement('div', { className: 'flex items-center justify-between mb-4' },
              React.createElement('div', { className: 'font-display font-semibold text-[15px] text-ink' }, '精选作品'),
              React.createElement('div', { className: 'font-display text-[12px] text-ink-mute' },
                (projects || []).length, ' 项',
              ),
            ),
            React.createElement('div', { className: 'space-y-0' },
              featured.map((p, i) => {
                const cover = p.blocks && p.blocks.find(b => b.type === 'photo' && b.url);
                const isLast = i === featured.length - 1;
                return React.createElement('button', {
                  key: p.id,
                  onClick: (e) => { e.preventDefault(); onOpenProject && onOpenProject(p.id); },
                  className: `w-full flex items-center gap-3 py-3 ${!isLast ? 'border-b border-line' : ''} text-left hover:bg-paper-soft/60 transition -mx-2 px-2 rounded-md group`,
                },
                  React.createElement('div', {
                    className: 'w-10 h-10 rounded-lg overflow-hidden bg-paper-soft shrink-0',
                  },
                    cover
                      ? React.createElement('img', {
                          src: cover.url, alt: p.title,
                          className: 'w-full h-full object-cover',
                          onError: (e) => { e.target.style.display = 'none'; },
                        })
                      : null
                  ),
                  React.createElement('div', { className: 'flex-1 min-w-0' },
                    React.createElement('div', { className: 'font-display font-medium text-[14px] text-ink truncate' },
                      p.title || '未命名项目'),
                    React.createElement('div', { className: 'font-display text-[12px] text-ink-mute truncate' },
                      p.role || p.subtitle || ''),
                  ),
                  React.createElement('div', { className: 'font-display text-[12px] text-ink-mute shrink-0 tabular-nums' },
                    p.year || ''),
                );
              }),
            ),
            React.createElement('a', {
              href: '#works',
              onClick: scrollToSection('#works'),
              className: 'mt-4 pt-4 border-t border-line flex items-center justify-between font-display text-[13px] text-ink-mute hover:text-accent transition',
            },
              '查看全部作品',
              React.createElement('span', null, '→'),
            ),
          ),
        ),
      ),
    );
  }

  // ─────────────────────────────────────────────
  // ABOUT — 关于我
  // ─────────────────────────────────────────────
  function AboutSection({ designer, editMode, onUpdate }) {
    return React.createElement('section', {
      id: 'about',
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16',
    },
      // 标签行
      React.createElement('div', { className: 'flex items-baseline gap-3 mb-4' },
        React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
        React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
          '关于 · About',
        ),
      ),
      // 大标题
      React.createElement('h2', {
        className: 'font-display font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.15] tracking-[-0.02em] text-ink mb-8 md:mb-10 max-w-3xl',
      },
        '一个人的工作室,',
        React.createElement('br'),
        React.createElement('span', { className: 'text-ink-mute' }, '一份专注的手艺。'),
      ),

      // 引言 + 3 张小卡横排,信息浓缩
      React.createElement('div', { className: 'grid grid-cols-12 gap-5 md:gap-6' },
        // 左:一段设计观引言(可编辑,原 approach 内容)
        React.createElement('div', { className: 'col-span-12 md:col-span-7' },
          React.createElement('div', { className: 'card p-6 md:p-8 h-full flex flex-col justify-between gap-6' },
            React.createElement('div', null,
              React.createElement('div', { className: 'font-display text-[12px] uppercase tracking-[0.16em] text-accent mb-4' }, '设计观'),
              React.createElement(EditableText, {
                value: designer.approach,
                onChange: (v) => onUpdate({ approach: v }),
                editMode: editMode,
                className: 'font-serif-cn text-[19px] md:text-[22px] text-ink leading-[1.6] block',
                multiline: true,
                as: 'div',
              }),
            ),
            React.createElement('div', { className: 'flex items-center gap-3 pt-4 border-t border-line' },
              React.createElement('span', { className: 'inline-block w-7 h-7 rounded-full bg-paper-soft flex items-center justify-center font-display text-[11px] text-ink-mute' }, '刘'),
              React.createElement('div', { className: 'font-display text-[13px] text-ink-mute' },
                React.createElement('span', { className: 'text-ink' }, designer.name || ''),
                ' · ',
                designer.role || '',
              ),
            ),
          ),
        ),
        // 右:3 张紧凑小卡
        React.createElement('div', { className: 'col-span-12 md:col-span-5 grid grid-cols-1 gap-4' },
          React.createElement('div', { className: 'card p-5' },
            React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-2' }, '现况'),
            React.createElement('div', { className: 'font-display font-medium text-[16px] text-ink' },
              '2026 春季 · 视觉 / 品牌岗',
            ),
          ),
          React.createElement('div', { className: 'card p-5' },
            React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-3' }, '工具箱'),
            React.createElement('div', { className: 'flex flex-wrap gap-1.5' },
              ['Figma', 'Illustrator', 'InDesign', 'After Effects', 'Cinema 4D', 'Glyphs'].map(t =>
                React.createElement('span', {
                  key: t,
                  className: 'inline-flex items-center px-2.5 py-0.5 rounded-full bg-paper-soft text-ink font-display text-[12px]',
                }, t)
              )
            ),
          ),
          React.createElement('div', { className: 'card p-5' },
            React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-2' }, '在别处'),
            React.createElement('div', { className: 'flex flex-wrap gap-x-4 gap-y-1.5' },
              (designer.socials || []).map((s, i) =>
                React.createElement('span', { key: s.id || i, className: 'font-display text-[13px] text-ink' },
                  s.label,
                  React.createElement('span', { className: 'text-ink-mute ml-1.5' }, s.handle),
                )
              ),
            ),
          ),
        ),
      )
    );
  }

  // ─────────────────────────────────────────────
  // CLIENTS — 合作过的品牌
  // ─────────────────────────────────────────────
  function ClientsBand({ designer, editMode, onUpdate }) {
    const clients = designer.clients || [];
    return React.createElement('section', {
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-10 md:py-12',
    },
      React.createElement('div', { className: 'card p-6 md:p-8' },
        React.createElement('div', { className: 'flex items-baseline justify-between mb-5' },
          React.createElement('div', { className: 'flex items-baseline gap-3' },
            React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
            React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
              '合作过 · Clients & Collaborators'),
          ),
          React.createElement('div', { className: 'font-display text-[12px] text-ink-mute' },
            String(clients.length).padStart(2, '0'), ' 家'),
        ),
        React.createElement('div', { className: 'flex flex-wrap items-baseline gap-x-6 gap-y-3' },
          clients.map((c, i) =>
            React.createElement('div', { key: i, className: 'flex items-center gap-2' },
              editMode
                ? React.createElement('input', {
                    type: 'text', value: c,
                    className: 'font-display font-medium text-lg md:text-xl text-ink bg-transparent border-b border-dashed border-line focus:border-accent focus:outline-none',
                    onChange: (e) => {
                      const next = clients.slice();
                      next[i] = e.target.value;
                      onUpdate({ clients: next });
                    },
                    style: { width: (c.length + 2) + 'ch' },
                  })
                : React.createElement('span', { className: 'font-display font-medium text-lg md:text-xl text-ink hover:text-accent transition' }, c),
              editMode && React.createElement('button', {
                className: 'ml-1 text-accent text-sm opacity-60 hover:opacity-100',
                onClick: () => onUpdate({ clients: clients.filter((_, k) => k !== i) }),
              }, '×'),
              i < clients.length - 1 && React.createElement('span', { className: 'text-ink-faint ml-4' }, '/'),
            )
          ),
          editMode && React.createElement('button', {
            className: 'font-display text-[12px] px-3 py-1 rounded-full border border-dashed border-accent text-accent hover:bg-accent hover:text-white transition',
            onClick: () => onUpdate({ clients: [...clients, '新客户'] }),
          }, '+'),
        )
      )
    );
  }

  // ─────────────────────────────────────────────
  // PROJECTS GRID — 精选作品
  // ─────────────────────────────────────────────
  function ProjectsGrid({ projects, editMode, onOpenProject, onAddProject, onDeleteProject }) {
    return React.createElement('section', {
      id: 'works',
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16',
    },
      React.createElement('div', { className: 'flex items-end justify-between mb-8 md:mb-10 flex-wrap gap-4' },
        React.createElement('div', null,
          React.createElement('div', { className: 'flex items-baseline gap-3 mb-3' },
            React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
            React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
              '作品 · Selected Works'),
          ),
          React.createElement('h2', {
            className: 'font-display font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.15] tracking-[-0.02em] text-ink',
          }, '最近满意的作品。'),
          React.createElement('p', { className: 'mt-3 text-ink-mute text-[14px] max-w-xl leading-relaxed' },
            '每一个项目都留了完整的思考、图片和排版细节,点开慢慢看。'),
        ),
        React.createElement('div', { className: 'card-soft px-4 py-3 text-right' },
          React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-widest text-ink-mute' }, '共'),
          React.createElement('div', { className: 'font-display font-bold text-3xl text-ink tabular-nums' },
            String(projects.length).padStart(2, '0'),
            React.createElement('span', { className: 'text-ink-faint font-medium' }, ' 项'),
          ),
        ),
      ),

      // Featured hero card
      projects.length > 0 && React.createElement(ProjectHeroCard, {
        project: projects[0],
        editMode: editMode,
        onOpen: () => onOpenProject(projects[0].id),
        onDelete: () => onDeleteProject(projects[0].id),
      }),

      // Rest 2 cols
      projects.length > 1 && React.createElement('div', {
        className: 'grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-8 md:mt-10',
      },
        projects.slice(1).map((p, i) =>
          React.createElement(ProjectCard, {
            key: p.id,
            project: p,
            index: i + 1,
            editMode: editMode,
            onOpen: () => onOpenProject(p.id),
            onDelete: () => onDeleteProject(p.id),
          })
        )
      ),

      editMode && React.createElement('div', { className: 'mt-10 flex justify-center' },
        React.createElement('button', {
          className: 'font-display text-[13px] px-5 py-2.5 rounded-full border border-dashed border-accent text-accent hover:bg-accent hover:text-white transition',
          onClick: onAddProject,
        }, '+ 新增作品项目')
      )
    );
  }

  function ProjectHeroCard({ project, editMode, onOpen, onDelete }) {
    const cover = project.blocks && project.blocks.find(b => b.type === 'photo' && b.url);
    return React.createElement('article', {
      className: 'card overflow-hidden cursor-pointer group grid grid-cols-12',
      onClick: onOpen,
    },
      React.createElement('div', { className: 'col-span-12 md:col-span-8 relative overflow-hidden bg-paper-soft' },
        cover
          ? React.createElement('img', {
              src: cover.url, alt: project.title,
              className: 'w-full h-[360px] md:h-[520px] object-cover transition-transform duration-700 group-hover:scale-[1.02]',
              onError: (e) => { e.target.style.display = 'none'; },
            })
          : React.createElement('div', { className: 'photo-placeholder w-full h-[360px] md:h-[520px]' }, '无封面'),
        React.createElement('div', {
          className: 'absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur font-display text-[11px] uppercase tracking-widest text-ink',
        },
          React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
          '精选 · Featured',
        ),
        editMode && React.createElement('button', {
          className: 'absolute top-4 right-4 bg-ink text-white px-3 py-1.5 rounded-full font-display text-[11px] hover:bg-accent transition',
          onClick: (e) => { e.stopPropagation(); if (confirm('删除该项目?')) onDelete(); },
        }, '删除'),
      ),
      React.createElement('div', { className: 'col-span-12 md:col-span-4 p-6 md:p-8 flex flex-col justify-between' },
        React.createElement('div', null,
          React.createElement('div', { className: 'font-display text-[12px] uppercase tracking-[0.16em] text-accent mb-3' },
            project.year || '', ' · ', project.role || '',
          ),
          React.createElement('h3', {
            className: 'font-display font-bold text-2xl md:text-3xl leading-[1.15] tracking-[-0.02em] text-ink group-hover:text-accent transition',
          }, project.title || '未命名项目'),
          React.createElement('div', {
            className: 'mt-2 font-display text-[14px] text-ink-mute',
          }, project.subtitle || ''),
          React.createElement('p', {
            className: 'mt-5 font-display text-[14px] text-ink-soft leading-[1.75] line-clamp-3',
          }, project.summary || ''),
        ),
        React.createElement('div', {
          className: 'mt-6 inline-flex items-center gap-2 self-start px-4 py-2 rounded-full bg-ink text-white font-display text-[13px] group-hover:bg-accent transition',
        },
          '查看项目',
          React.createElement('span', null, '↗'),
        ),
      ),
    );
  }

  function ProjectCard({ project, index, editMode, onOpen, onDelete }) {
    const cover = project.blocks && project.blocks.find(b => b.type === 'photo' && b.url);
    return React.createElement('article', {
      className: 'card overflow-hidden cursor-pointer group',
      onClick: onOpen,
    },
      React.createElement('div', { className: 'relative overflow-hidden bg-paper-soft' },
        cover
          ? React.createElement('img', {
              src: cover.url, alt: project.title,
              className: 'w-full h-64 md:h-[340px] object-cover transition-transform duration-700 group-hover:scale-[1.02]',
              onError: (e) => { e.target.style.display = 'none'; },
            })
          : React.createElement('div', { className: 'photo-placeholder w-full h-64 md:h-[340px]' }, '无封面'),
        React.createElement('div', {
          className: 'absolute top-3 left-3 font-display text-[11px] bg-white/95 backdrop-blur px-2.5 py-1 rounded-full uppercase tracking-widest text-ink tabular-nums',
        }, String(index + 1).padStart(2, '0')),
        editMode && React.createElement('button', {
          className: 'absolute top-3 right-3 bg-ink text-white px-3 py-1 rounded-full font-display text-[11px] hover:bg-accent transition',
          onClick: (e) => { e.stopPropagation(); if (confirm('删除该项目?')) onDelete(); },
        }, '删除'),
      ),
      React.createElement('div', { className: 'p-5 md:p-6' },
        React.createElement('div', { className: 'flex items-baseline gap-3 mb-2' },
          React.createElement('span', { className: 'font-display text-[12px] text-accent tabular-nums' }, project.year || '—'),
          React.createElement('span', { className: 'text-ink-faint' }, '/'),
          React.createElement('span', { className: 'font-display text-[12px] text-ink-mute' }, project.role || ''),
        ),
        React.createElement('h3', {
          className: 'font-display font-semibold text-xl md:text-2xl text-ink leading-[1.2] tracking-[-0.01em] group-hover:text-accent transition',
        }, project.title || '未命名项目'),
        React.createElement('p', { className: 'mt-2 text-ink-mute text-[14px] leading-relaxed line-clamp-2' },
          project.summary || project.subtitle || ''
        ),
      )
    );
  }

  // ─────────────────────────────────────────────
  // RECOGNITION
  // ─────────────────────────────────────────────
  function Recognition({ designer, editMode, onUpdate }) {
    const items = designer.recognition || [];
    return React.createElement('section', {
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-10 md:py-12',
    },
      React.createElement('div', { className: 'card p-6 md:p-8' },
        React.createElement('div', { className: 'flex items-baseline justify-between mb-6 flex-wrap gap-3' },
          React.createElement('div', null,
            React.createElement('div', { className: 'flex items-baseline gap-3 mb-2' },
              React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
              React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
                '荣誉 · Recognition'),
            ),
            React.createElement('h2', { className: 'font-display font-bold text-xl md:text-2xl text-ink tracking-[-0.02em]' },
              '奖项与媒体报道'),
          ),
          React.createElement('div', { className: 'font-display text-[12px] text-ink-mute' },
            String(items.length).padStart(2, '0'), ' 项'),
        ),
        React.createElement('div', { className: 'space-y-0' },
          items.map((r, i) =>
            React.createElement('div', {
              key: r.id || i,
              className: `flex items-center gap-4 py-4 ${i < items.length - 1 ? 'border-b border-line' : ''}`,
            },
              React.createElement('div', { className: 'w-6 h-6 rounded-full bg-paper-soft flex items-center justify-center shrink-0 font-display text-[11px] text-ink-mute tabular-nums' },
                String(i + 1).padStart(2, '0')),
              React.createElement('div', { className: 'font-display text-[13px] text-accent tabular-nums w-14 shrink-0' },
                editMode
                  ? React.createElement('input', {
                      type: 'text', value: r.year,
                      className: 'bg-transparent border-b border-dashed border-line focus:border-accent focus:outline-none w-full',
                      onChange: (e) => {
                        const next = items.slice();
                        next[i] = { ...r, year: e.target.value };
                        onUpdate({ recognition: next });
                      },
                    })
                  : r.year
              ),
              React.createElement('div', { className: 'flex-1 font-display text-[15px] md:text-[17px] text-ink' },
                editMode
                  ? React.createElement('input', {
                      type: 'text', value: r.title,
                      className: 'w-full bg-transparent border-b border-dashed border-line focus:border-accent focus:outline-none',
                      onChange: (e) => {
                        const next = items.slice();
                        next[i] = { ...r, title: e.target.value };
                        onUpdate({ recognition: next });
                      },
                    })
                  : r.title
              ),
              editMode && React.createElement('button', {
                className: 'text-accent text-sm opacity-60 hover:opacity-100',
                onClick: () => onUpdate({ recognition: items.filter((_, k) => k !== i) }),
              }, '×'),
            )
          ),
          editMode && React.createElement('button', {
            className: 'mt-4 font-display text-[12px] px-4 py-2 rounded-full border border-dashed border-accent text-accent hover:bg-accent hover:text-white transition',
            onClick: () => onUpdate({
              recognition: [...items, { id: uid(), year: '2026', title: '新的奖项 / 媒体报道' }],
            }),
          }, '+ 添加荣誉'),
        )
      )
    );
  }

  // ─────────────────────────────────────────────
  // INTERNSHIP
  // ─────────────────────────────────────────────
  function InternshipSection({ internships, editMode, onUpdate, onAdd, onDelete }) {
    return React.createElement('section', {
      id: 'internship',
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16',
    },
      React.createElement('div', { className: 'flex items-end justify-between mb-8 md:mb-10 flex-wrap gap-4' },
        React.createElement('div', null,
          React.createElement('div', { className: 'flex items-baseline gap-3 mb-3' },
            React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
            React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
              '经历 · Experience'),
          ),
          React.createElement('h2', {
            className: 'font-display font-bold text-3xl md:text-4xl lg:text-[44px] leading-[1.15] tracking-[-0.02em] text-ink',
          },
            '在这些工作室里,',
            React.createElement('br'),
            React.createElement('span', { className: 'text-ink-mute' }, '我学会让方案落回现实。'),
          ),
        ),
        React.createElement('div', { className: 'font-display text-[12px] text-ink-mute' },
          String(internships.length).padStart(2, '0'), ' 段经历'),
      ),
      React.createElement('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-5' },
        internships.map((item, i) => React.createElement(InternshipCard, {
          key: item.id,
          item: item,
          index: i,
          editMode: editMode,
          onUpdate: (patch) => onUpdate(item.id, patch),
          onDelete: () => onDelete(item.id),
        }))
      ),
      editMode && React.createElement('div', { className: 'mt-10 flex justify-center' },
        React.createElement('button', {
          className: 'font-display text-[13px] px-5 py-2.5 rounded-full border border-dashed border-accent text-accent hover:bg-accent hover:text-white transition',
          onClick: onAdd,
        }, '+ 新增实习经历')
      )
    );
  }

  function InternshipCard({ item, index, editMode, onUpdate, onDelete }) {
    return React.createElement('div', {
      className: 'card p-6 relative flex flex-col gap-3',
    },
      React.createElement('div', { className: 'flex items-center justify-between' },
        React.createElement('div', { className: 'inline-flex items-center gap-2 font-display text-[12px] text-ink-mute tabular-nums' },
          React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
          React.createElement(EditableText, {
            value: item.period,
            onChange: (v) => onUpdate({ period: v }),
            editMode: editMode,
            as: 'span',
          })
        ),
        React.createElement('div', { className: 'font-display text-[11px] text-ink-faint tabular-nums' },
          String(index + 1).padStart(2, '0'),
        ),
      ),
      React.createElement(EditableText, {
        value: item.company,
        onChange: (v) => onUpdate({ company: v }),
        editMode: editMode,
        className: 'font-display font-semibold text-[19px] text-ink leading-tight',
        as: 'div',
      }),
      React.createElement('div', { className: 'flex items-center gap-2 font-display text-[13px] text-ink-mute' },
        React.createElement(EditableText, {
          value: item.role,
          onChange: (v) => onUpdate({ role: v }),
          editMode: editMode,
          as: 'span',
          className: 'text-accent',
        }),
        React.createElement('span', null, '·'),
        React.createElement(EditableText, {
          value: item.location,
          onChange: (v) => onUpdate({ location: v }),
          editMode: editMode,
          as: 'span',
        }),
      ),
      React.createElement(EditableText, {
        value: item.description,
        onChange: (v) => onUpdate({ description: v }),
        editMode: editMode,
        className: 'font-display text-[13.5px] text-ink-soft leading-[1.75]',
        multiline: true,
        as: 'p',
      }),
      editMode && React.createElement('button', {
        className: 'absolute top-4 right-4 bg-ink text-white px-2 py-0.5 rounded-full font-display text-[11px] hover:bg-accent transition',
        onClick: () => { if (confirm('删除此实习?')) onDelete(); },
      }, '×')
    );
  }

  // ─────────────────────────────────────────────
  // CONTACT
  // ─────────────────────────────────────────────
  function ContactCTA({ designer, editMode, onUpdate }) {
    return React.createElement('section', {
      id: 'contact',
      className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16',
    },
      React.createElement('div', { className: 'card p-8 md:p-12' },
        React.createElement('div', { className: 'flex items-baseline gap-3 mb-5' },
          React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
          React.createElement('span', { className: 'font-display text-[12px] uppercase tracking-[0.18em] text-ink-mute' },
            '联系 · Let\'s Talk'),
        ),
        React.createElement('h2', {
          className: 'font-display font-bold text-3xl md:text-5xl lg:text-[52px] leading-[1.1] tracking-[-0.02em] text-ink max-w-3xl',
        },
          '来聊聊,',
          React.createElement('br'),
          React.createElement('span', { className: 'text-ink-mute' }, '接下来该做的事。'),
        ),

        React.createElement('div', { className: 'mt-8 md:mt-10 grid grid-cols-12 gap-5 md:gap-6' },
          React.createElement('div', { className: 'col-span-12 md:col-span-6 flex flex-col justify-between gap-5' },
            React.createElement('div', null,
              React.createElement('div', { className: 'font-display text-[12px] uppercase tracking-[0.16em] text-ink-mute mb-3' },
                '目前接单方向'),
              React.createElement('p', { className: 'font-display text-[16px] md:text-[17px] leading-[1.75] text-ink-soft max-w-md' },
                '正在寻找视觉/品牌相关的全职机会,也接品牌重塑、书籍装帧、展览视觉等独立合作。'),
              React.createElement('div', { className: 'mt-4 flex flex-wrap gap-1.5' },
                (designer.services || []).slice(0, 6).map((s, i) =>
                  React.createElement('span', {
                    key: i,
                    className: 'inline-block px-2.5 py-1 rounded-full bg-paper-soft font-display text-[12px] text-ink',
                  }, s)
                )
              ),
            ),
            React.createElement('a', {
              href: 'mailto:' + (designer.email || ''),
              className: 'inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-white font-display font-medium text-[14px] hover:bg-accent-soft transition group self-start',
            },
              '发一封邮件',
              React.createElement('span', {
                className: 'inline-flex transition-transform group-hover:translate-x-0.5',
              }, '↗'),
            ),
          ),
          React.createElement('div', { className: 'col-span-12 md:col-span-6 space-y-3' },
            React.createElement('a', {
              href: 'mailto:' + (designer.email || ''),
              className: 'block card-soft p-4 md:p-5 hover:border-accent transition',
            },
              React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-1' }, '邮箱'),
              React.createElement(EditableText, {
                value: designer.email,
                onChange: (v) => onUpdate({ email: v }),
                editMode: editMode,
                className: 'font-display font-semibold text-[18px] md:text-[20px] text-ink block',
                as: 'div',
              })
            ),
            React.createElement('div', { className: 'card-soft p-4 md:p-5' },
              React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-1' }, '电话'),
              React.createElement(EditableText, {
                value: designer.phone,
                onChange: (v) => onUpdate({ phone: v }),
                editMode: editMode,
                className: 'font-display font-semibold text-[18px] md:text-[20px] text-ink block',
                as: 'div',
              })
            ),
            React.createElement('div', { className: 'card-soft p-4 md:p-5' },
              React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-1' }, '所在城市'),
              React.createElement(EditableText, {
                value: designer.location,
                onChange: (v) => onUpdate({ location: v }),
                editMode: editMode,
                className: 'font-display font-semibold text-[18px] md:text-[20px] text-ink block',
                as: 'div',
              })
            ),
          ),
        ),
      )
    );
  }

  // ─────────────────────────────────────────────
  // FOOTER — 参考图底部状态栏
  // ─────────────────────────────────────────────
  function Footer({ designer, editButton }) {
    return React.createElement('footer', null,
      // 上层信息栏
      React.createElement('div', {
        className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-12 md:py-16 border-t border-line',
      },
        React.createElement('div', { className: 'grid grid-cols-12 gap-6' },
          React.createElement('div', { className: 'col-span-12 md:col-span-6' },
            React.createElement('div', { className: 'flex items-center gap-2 mb-4' },
              React.createElement('span', { className: 'inline-block w-4 h-4 rounded-full border-[1.5px] border-accent' }),
              React.createElement('span', { className: 'font-display font-semibold text-[16px] text-ink' }, designer.name || ''),
            ),
            React.createElement('p', { className: 'font-serif-cn text-[20px] md:text-[24px] text-ink leading-[1.5] max-w-md' },
              '感谢你读到这里,期待和你聊聊。'),
          ),
          React.createElement('div', { className: 'col-span-6 md:col-span-3 space-y-1.5 font-display text-[13px]' },
            React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-2' }, '联系'),
            React.createElement('div', { className: 'text-ink' }, designer.email || ''),
            React.createElement('div', { className: 'text-ink' }, designer.phone || ''),
            React.createElement('div', { className: 'text-ink-mute' }, designer.location || ''),
          ),
          React.createElement('div', { className: 'col-span-6 md:col-span-3 space-y-1.5 font-display text-[13px]' },
            React.createElement('div', { className: 'font-display text-[11px] uppercase tracking-[0.16em] text-ink-mute mb-2' }, '导航'),
            [
              { label: '作品', hash: '#works' },
              { label: '关于', hash: '#about' },
              { label: '经历', hash: '#internship' },
              { label: '联系', hash: '#contact' },
            ].map(l => React.createElement('a', {
              key: l.hash,
              href: l.hash,
              onClick: scrollToSection(l.hash),
              className: 'block text-ink hover:text-accent transition',
            }, l.label))
          ),
        ),
      ),
      // 底部状态栏 — 参考图底部风格
      React.createElement('div', {
        className: 'border-t border-line bg-paper-soft/60',
      },
        React.createElement('div', {
          className: 'max-w-[1240px] mx-auto px-6 md:px-10 py-3 flex items-center justify-between font-display text-[12px] text-ink-mute',
        },
          React.createElement('div', { className: 'flex items-center gap-2' },
            React.createElement('span', { className: 'inline-block w-1.5 h-1.5 rounded-full bg-accent' }),
            '所有内容已更新',
          ),
          React.createElement('div', { className: 'flex items-center gap-3' },
            React.createElement('span', null,
              '© ', (designer.year || '2026'), ' ', (designer.name || ''),
            ),
            editButton && React.createElement('span', { className: 'opacity-40 hover:opacity-100 transition' }, editButton),
          ),
        )
      ),
    );
  }

  window.__SHAPE__.HomeView = {
    Nav, Hero, AboutSection, ClientsBand, ProjectsGrid, Recognition, InternshipSection, ContactCTA, Footer,
  };
})();
