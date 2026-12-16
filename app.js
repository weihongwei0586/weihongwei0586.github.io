const projectDetails = {
  "android": {
    "platform": "ANDROID  /  DRIVER NAVIGATION",
    "title": "接驾途中，乘客改了下车点",
    "summary": "司机还在去上车点的路上。此时乘客改了下车点，屏幕上的后半程路线需要更新，当前的接驾指引却必须继续。我的工作是让算路、地图和语音各自使用正确的行程信息。",
    "sections": [
      [
        "把接驾目标和订单终点分开",
        "订单更新时，业务层可能替换整个订单对象。即使地图收到了改点通知，后续算路仍可能从旧对象读到原地址。我把上车点和下车点分别维护，让算路、地图视野和终点提示从同一入口读取最新终点。只改途经点时，保留已有终点。"
      ],
      [
        "按司机正在看的内容更新",
        "如果司机已经展开全程路线，就重新计算后续送驾段。如果屏幕只显示接驾路线，就更新途经点和终点提示。真正改动上车点时，再更新接驾目标和碰面信息。"
      ],
      [
        "乘客折返时，恢复已经走过的路",
        "过去，绘制剩余步行路线会截短下一次定位匹配用的点串。我让定位匹配和地图绘制共用完整路线，只按当前路段索引裁剪显示。乘客往回走时，线段可以恢复，头像与朝向也能跟着匹配位置移动。"
      ],
      [
        "巡航中的地图刷新",
        "司机拖动地图时，旧请求可能比新请求更晚返回。我按当前视野选择查询中心，过滤迟到的结果，按坐标复用热点标记。热度变化只更新相关信息，让司机正在查看的路线和选中状态得以保留。"
      ]
    ]
  },
  "harmony": {
    "platform": "HARMONYOS  /  NAVIGATION SDK",
    "title": "两张地图共存，谁来播报？",
    "summary": "司机从巡航页打开热力图时，原页面仍在后台运行。地图初始化的先后顺序也可能与页面打开顺序相反。我参与设计并实现了原生与 React Native 共用的导航实例栈。",
    "sections": [
      [
        "先登记页面，地图就绪后再绑定",
        "原生页面出现时预留栈位，地图异步就绪后按实例标识绑定导航适配器。React Native 页面还要核对 ArkUI 栈顶和真实可见状态，避免预加载页面或更晚加载完的旧地图抢走播报。"
      ],
      [
        "业务继续，语音只交给当前实例",
        "后台订单页收到到达事件，仍需上报、通知订单业务并退出全屏。我把这些处理与语音播放分开，只有当前激活的实例可以播报到达。直接触发的提示音也要检查实例状态。"
      ],
      [
        "旧场景退出时，新场景可能已开始",
        "同一张地图从接驾切到等驾时，动画结束回调可能同步启动新场景。我按地图隔离事件分发，再给每次启动记录一个序号。旧场景继续清理前先核对序号，避免把新场景一起停掉。"
      ],
      [
        "在设备上核对交接顺序",
        "我把鸿蒙真机前台页面、实例状态和引擎日志按时间对齐。打开原生热力图时，跨端巡航引擎暂停。返回时，同一个巡航实例恢复，此时热力图的销毁流程还在进行。"
      ]
    ]
  },
  "react": {
    "platform": "REACT NATIVE  /  NAVIGATION SDK",
    "title": "导航可以少画，判断仍要精确到米",
    "summary": "从 2,001 米到 2,000 米，屏幕上可能一直显示「2 公里」，出口提示却恰好需要在这一米开始闪烁。我把导航判断与界面刷新分开，让它们各自按需要更新。",
    "sections": [
      [
        "保留米级事件，缩小刷新范围",
        "我保留原始距离供出口提示判断，让文字组件只订阅显示值。路况条把静态色块和图标与动态进度分开，隐藏组件暂停动画和订阅。超速箭头只在透明度档位变化或恢复显示的首帧写入。"
      ],
      [
        "用相同输入核对动画",
        "以 60 Hz 回放同一段 9 秒输入，超速箭头的透明度赋值尝试从 1,620 次降至 270 次，减少 83.3%。再覆盖跳帧、重新显示和减少动态效果等场景，594 个检查点的透明度与动画启停状态均与原实现一致。"
      ],
      [
        "从零建设导航设置 SDK",
        "我为完整设置页和行中快捷面板实现了共用的设置 SDK。司机快速换号再切回时，仍有写入任务的账号会复用原队列。落盘与上传共用同一份快照，收到回包时核对修改版本，避免覆盖之后的选择。"
      ],
      [
        "多个 JS 运行时共用原生页面栈",
        "不同业务包各有自己的 JS 运行时。我通过 TurboModule 和 CodeGen 接入原生页面栈，用页面标识和递增版本过滤旧通知。步行路线提前算好时先暂存，页面获得授权再启动引导，并按页面状态控制提示与播报。"
      ]
    ]
  },
  "mona": {
    "platform": "MONA  /  IN-CAR MAPS",
    "title": "车机跑了一夜，内存涨在哪里？",
    "summary": "在 Mona 车机地图项目中，我负责导航与泊车转场、车辆信号和三维车模联动，也参与了长时间运行下的卡顿与内存排查。车机桌面持续运行，页面退出后留下的对象和后台任务会逐渐累积。",
    "sections": [
      [
        "用两轮长稳实验缩小范围",
        "团队做了两轮各约 13 小时的导航实验，分别隔离不同模块。一次实验中 Java 堆基本稳定，原生内存仍持续增长。我们据此把下一步排查重点放在 Native 分配栈。"
      ],
      [
        "按动态库追踪内存增长",
        "我接入原生内存采集工具，配合团队脚本定期拉取快照，用匹配的符号文件还原调用栈。我编写批量解析工具，合并相同分配栈，按动态库统计次数和字节数，绘制趋势图，对照实车上不同版本的定位库。"
      ],
      [
        "分清慢消息和消息积压",
        "我结合主线程消息分发耗时、队列积压和线程 CPU 采样排查卡顿。对高频车控输入，在投递到主线程前先节流、去重。排查 Java 泄漏时，我给检索视图标注创建入口和时间，再沿引用链定位退出后仍被持有的实例。"
      ],
      [
        "转场进行到一半，驾驶员又换了挡",
        "我实现了导航进入自动泊车和返回导航的镜头过渡，联动相机、三维车模与面板。分屏拖动时按进度插值车模位置。换挡打断动画时也会通知转场结束，让全景影像及时接管画面。"
      ]
    ]
  }
};

const languageStorageKey = 'weihongwei-portfolio-language';
let language = 'zh';
let activeProject = null;
let copyStatusKey = '';
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
const dialog = document.querySelector('#project-dialog');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const languageButtons = [...document.querySelectorAll('[data-language]')];

function copy(key) {
  return portfolioCopy[language][key];
}

function renderFilterStatus() {
  const selected = filters.find(button => button.getAttribute('aria-pressed') === 'true');
  const count = cards.filter(card => !card.hidden).length;
  const key = selected.dataset.filter === 'all' ? 'filter.all' : 'filter.platform';
  document.querySelector('#filter-status').textContent = copy(key)
    .replace('{count}', String(count)).replace('{platform}', selected.textContent.trim());
}

function renderProject() {
  if (!activeProject) return;
  const project = (language === 'en' ? projectDetailsEn : projectDetails)[activeProject];
  document.querySelector('#dialog-platform').textContent = project.platform;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-summary').textContent = project.summary;
  const content = document.querySelector('#dialog-content');
  content.replaceChildren();
  project.sections.forEach(([title, body]) => {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    const paragraph = document.createElement('p');
    heading.textContent = title;
    paragraph.textContent = body;
    section.append(heading, paragraph);
    content.append(section);
  });
}

function updateMenuLabel() {
  menuButton.setAttribute('aria-label', copy(navigation.classList.contains('is-open') ? 'menu.close' : 'menu.open'));
}

function setLanguage(nextLanguage, persist = false) {
  language = nextLanguage === 'en' ? 'en' : 'zh';
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    // Only developer-authored local strings contain markup; no external input is rendered.
    element.innerHTML = copy(element.dataset.i18n);
  });
  ['aria-label', 'content', 'alt'].forEach(attribute => {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
      element.setAttribute(attribute, copy(element.getAttribute(`data-i18n-${attribute}`)));
    });
  });
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  updateMenuLabel();
  renderFilterStatus();
  renderProject();
  document.querySelector('#copy-status').textContent = copyStatusKey ? copy(copyStatusKey) : '';
  if (persist) {
    // Switching still works when storage is disabled or unavailable.
    try { localStorage.setItem(languageStorageKey, language); } catch {}
  }
}

languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language, true)));
filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  cards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.category !== selected; });
  document.querySelector('.projects-grid').classList.toggle('filtered', selected !== 'all');
  renderFilterStatus();
}));

document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  activeProject = button.dataset.project;
  renderProject();
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  activeProject = null;
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  updateMenuLabel();
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  updateMenuLabel();
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header')) closeMenu();
});
const navLinks = [...document.querySelectorAll('.nav-link')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    });
  }, {rootMargin: '-15% 0px -60% 0px'});
  ['projects', 'about', 'experience', 'expertise'].forEach(id => observer.observe(document.getElementById(id)));
}
document.querySelector('#copy-email').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText('weihongwei0586@gmail.com');
    copyStatusKey = 'copy.success';
  } catch {
    copyStatusKey = 'copy.error';
  }
  document.querySelector('#copy-status').textContent = copy(copyStatusKey);
});
let savedLanguage = 'zh';
try { savedLanguage = localStorage.getItem(languageStorageKey) || 'zh'; } catch {}
setLanguage(savedLanguage);
document.querySelector('#year').textContent = String(new Date().getFullYear());
