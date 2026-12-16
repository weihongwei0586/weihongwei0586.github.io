const projectDetails = {
  "android": {
    "platform": "ANDROID  /  DRIVER NAVIGATION",
    "title": "修改下车点不影响接驾导航",
    "summary": "乘客在接驾途中改了下车点，司机仍按原路线前往上车点。展开全程路线时，地图会显示按新目的地计算的送驾路线。我负责调整订单更新后的算路和地图显示逻辑。",
    "sections": [
      [
        "接驾和送驾分别更新",
        "过去，订单更新后，算路模块有时仍从旧订单中读取下车点。我把上车点和下车点分开维护，算路、地图视野和终点提示都从同一处读取最新目的地。只修改途经点时，原来的终点保持不变。"
      ],
      [
        "全程路线只重算送驾段",
        "全程路线展开时，修改下车点只需重算送驾段。如果司机只看接驾路线，地图更新途经点和终点提示即可。只有上车点发生变化，接驾目标和司乘碰面信息才随之更新。"
      ],
      [
        "乘客折返时，步行路线可以恢复",
        "乘客走过一段路后，地图会隐藏已走过的部分。原先这部分坐标也从定位匹配所用的路线中删掉了，乘客一旦折返，头像和路线就可能错位。现在定位始终使用完整路线，绘制时再按当前位置截取剩余路段。"
      ],
      [
        "刷新热点时保留司机的选择",
        "司机在巡航地图上选中热点后，热度更新不会清除已选地点和路线。我按坐标复用地图标记，只更新变化的内容。司机拖动地图后，系统会忽略与当前视野不符的查询结果。"
      ]
    ]
  },
  "harmony": {
    "platform": "HARMONYOS  /  NAVIGATION SDK",
    "title": "切换地图后，订单页仍可上报到达",
    "summary": "在鸿蒙司机端，订单页被其他地图覆盖后，仍能完成到达上报并通知订单系统。语音提示则只由当前激活的导航实例播放。我参与设计和开发了原生页面与 React Native 页面共用的导航实例栈。",
    "sections": [
      [
        "播报权限取决于页面的实际位置",
        "后打开的页面有时会先加载完地图。为避免旧地图随后取得播报权限，原生页面一打开就预留栈位，地图就绪后再按标识绑定。对于预加载的 React Native 页面，还要确认它已位于 ArkUI 页面栈顶且实际可见。"
      ],
      [
        "订单处理和语音播放各自判断",
        "司机到达后，后台订单页仍需退出全屏导航、上报到达并通知订单系统。我把播报权限的检查放到播放语音的环节，保留这些业务处理。直接由页面播放的提示音也遵循同一规则。"
      ],
      [
        "旧场景退出时，新场景不受影响",
        "从接驾切换到等驾时，接驾动画的结束回调可能已经启动等驾流程。我为每张地图单独分发事件，并为每次启动分配序号。清理旧场景前先核对序号，避免误停刚启动的等驾流程。"
      ],
      [
        "真机记录中的一次切换",
        "我按时间对照了鸿蒙真机上的前台页面和引擎日志。打开原生热力图时，React Native 巡航引擎暂停。返回巡航页时，恢复的是原来的实例，此时热力图还没有完全销毁。"
      ]
    ]
  },
  "react": {
    "platform": "REACT NATIVE  /  NAVIGATION SDK",
    "title": "超速箭头的透明度赋值尝试减少 83.3%",
    "summary": "以 60 Hz 回放同一段 9 秒动画，超速箭头的透明度赋值尝试从 1,620 次降至 270 次，减少 83.3%。在包含跳帧、重新显示和减少动态效果等情形的 594 个检查点上，透明度与动画启停状态均与原版一致。",
    "sections": [
      [
        "透明度有变化时才写入",
        "相邻几帧的箭头透明度经常相同。我让动画仅在透明度档位变化时写入新值。箭头隐藏时暂停动画，重新显示的第一帧再写入当前值，避免短暂显示上一次的状态。"
      ],
      [
        "距离文字可以少刷新，出口提示仍精确到米",
        "从 2,001 米行驶到 2,000 米，屏幕上可能始终显示“2 公里”，出口提示却需要在这一米内开始闪烁。提示逻辑沿用原始距离，文字组件只在显示内容变化时刷新。路况条也只移动进度标记，保留原有色块和图标。"
      ],
      [
        "切换账号后保留最新的导航设置",
        "我从零开发了设置页和行程中快捷面板共用的导航设置 SDK。司机切回原账号时，尚未写完的设置仍由原队列处理。本地保存和上传使用同一份快照，收到响应时再核对修改版本，避免旧数据覆盖新的选择。"
      ],
      [
        "跨业务包切换时，旧页面不再接管导航",
        "不同业务包各自运行 JavaScript，前台页面由原生页面栈统一确认。我通过 TurboModule 和 CodeGen 接入原生模块，按页面标识和版本号过滤过期通知。步行路线如果提前算好，页面会先保存路线，取得授权后再启动引导。"
      ]
    ]
  },
  "mona": {
    "platform": "MONA  /  IN-CAR MAPS",
    "title": "按动态库追踪 Mona 车机的内存增长",
    "summary": "两轮各约 13 小时的导航实验中，团队都观察到原生内存持续增长。为追踪这些内存的分配来源，我接入内存采集工具，编写批量解析程序，按动态库绘制内存变化曲线。",
    "sections": [
      [
        "第二轮实验中，Java 堆基本稳定",
        "两轮实验分别排除了不同模块的影响。第二轮中，Java 堆用量基本不变，进程占用的内存却仍在增加。我们因此把排查重点放到原生内存的分配栈上。"
      ],
      [
        "从内存快照追溯到代码",
        "我配合团队的采集脚本定期提取快照，用对应版本的符号文件还原调用栈。解析程序合并相同的分配栈，按动态库统计分配次数和字节数。在实车上对比不同版本的定位库时，可以直接查看各自的变化曲线。"
      ],
      [
        "区分主线程处理慢与消息积压",
        "我对照消息处理耗时、队列积压和线程 CPU 采样排查卡顿。以方向盘转角为例，车控信号进入主线程前先限频，进入主线程后再比较角度。只有角度发生变化时才更新三维车模。"
      ],
      [
        "换挡时，全景影像可中断泊车转场",
        "我负责导航与自动泊车之间的镜头切换、三维车模和面板联动。驾驶员中途换挡时，程序会取消动画并通知相关页面转场结束，全景影像无需等待动画播完。为复现这类时序问题，我还开发了泊车数据回放工具。"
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
