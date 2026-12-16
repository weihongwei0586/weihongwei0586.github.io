const projectDetails = {
  "android": {
    "platform": "ANDROID  /  DRIVER NAVIGATION",
    "title": "接驾与等驾阶段的动态算路",
    "summary": "接驾目标与送驾终点独立维护。修改下车点不会中断接驾导航，等驾期间的途经点和终点变更也能同步反映在路线、标记和地图视野中。",
    "sections": [
      [
        "用终点快照消除订单对象替换后的旧引用",
        "业务层更新订单时可能直接替换订单对象，导航初始化时保存的接口仍指向旧对象。我将上车点和订单终点分开存储，按事件类型更新对应的 POI。算路、地图视野与引导文案从统一入口读取终点副本，避免单次请求对 POI 的修改影响后续算路。"
      ],
      [
        "按行程阶段与展示状态选择重算范围",
        "接驾页展示全程路线时，下车点变更仅重算送驾段。仅展示接驾段时，更新途经点及终点提示。等驾页将订单事件与导航实例事件交给同一处理方法，同步重算路线并更新覆盖物和视野。"
      ],
      [
        "定位匹配使用完整点集，绘制只更新可见折线",
        "乘客折返时，如果将裁剪后的折线继续用于定位匹配，路段索引会发生偏移。我保留完整点集，通过匹配坐标和路段索引计算剩余折线。更换点集和更新进度时加锁，索引无效则保留上一帧，点集指纹与进度均未变化时跳过重绘。"
      ],
      [
        "巡航热点按视野查询、按坐标复用",
        "跟车状态下采用车辆前方的参考点，拖动地图使车辆离开视野后改用可视区域中心。新请求发起时取消旧请求，并校验时间标记以过滤迟到响应。渲染端按坐标复用标记，仅在热度、样式或文案变化时更新图标，保留已选热点及对应路线。"
      ],
      [
        "地图操作和导航事件按实例分发",
        "同一进程中可能同时存在订单页、巡航页和热力图。我将各业务场景的 Presenter 与回调绑定到所属地图，退出场景时解除绑定。业务事件按场景分发，语音播放则单独检查当前激活的导航实例。"
      ]
    ]
  },
  "harmony": {
    "platform": "HARMONYOS  /  ARKTS",
    "title": "多实例导航的生命周期与事件隔离",
    "summary": "原生页面和 React Native 页面共用导航实例栈。地图初始化顺序不再决定语音播放权，后台订单页仍可处理到达事件。真机日志验证了跨端巡航与原生热力图之间的引擎切换。",
    "sections": [
      [
        "先确定栈顺序，再异步绑定地图",
        "页面展示时分配稳定标识并预留栈位，地图就绪后按标识绑定导航适配器。React Native 组件挂载可能早于页面展示，因此还需通过页面锚点定位 ArkUI 导航栈，校验栈顶索引和页面可见状态，避免预加载页面提前激活。"
      ],
      [
        "将语音权限从订单状态处理中分离",
        "全屏订单页被覆盖后仍需上报到达、通知订单系统并退出全屏。我只在语音播放前校验激活状态，分别覆盖引擎 TTS 回调、页面直接触发的提示音及设置切换提示。"
      ],
      [
        "场景序号防止同步重入造成误清理",
        "接驾场景停止时，动画结束回调可能同步启动等驾场景。两个场景共用地图，仅检查地图标识仍会误停新场景。每次启动时递增场景序号，旧回调返回后重新核对序号，仅清理仍属于原场景的资源。"
      ],
      [
        "按引擎实例核对暂停和恢复",
        "将页面生命周期、实例栈状态和引擎日志按时间对齐。打开原生热力图时，跨端巡航引擎暂停。返回后，同一巡航实例在热力图销毁完成前恢复。退栈逻辑因此需要复核当前栈顶和适配器归属。"
      ],
      [
        "自动日夜模式保留用户偏好",
        "根据定位及当地日出日落计算实际显示主题，将用户选择的自动模式与当前昼夜状态分开保存。底图、导航诱导组件和设置面板订阅同一主题变化，避免自动切换把用户偏好改成固定模式。"
      ]
    ]
  },
  "react": {
    "platform": "REACT NATIVE  /  TYPESCRIPT",
    "title": "导航 SDK 的跨端桥接与状态一致性",
    "summary": "开发了完整设置页和行中快捷面板共用的导航设置 SDK，参与驾车及步行导航的原生桥接。通过运行时隔离、版本校验和按值订阅，分别处理页面切换、设置并发修改及高频导航数据刷新。",
    "sections": [
      [
        "跨 Bundle 激活事件按运行时和页面标识路由",
        "不同业务包各有独立的 JavaScript 运行环境。通过 CodeGen 定义 TurboModule 接口，用页面标识关联原生根视图。Android 主线程检查 Activity 生命周期、分屏焦点、Fragment 遮挡和 ReactContext 归属，再按页面回传激活状态与版本号。"
      ],
      [
        "换图过程按顺序移交控制权",
        "新地图就绪前，原导航实例仍受当前页面授权约束。原实例停用成功后才激活新实例。若停用过程触发同步回调，则重新检查绑定关系和授权版本。步行导航在页面授权前暂存已算好的路线，获准后再启动引导。"
      ],
      [
        "设置持久化支持快速换号与并发修改",
        "按司机、业务类型和产品线隔离内存状态，按实际存储键串行写入。切回原账号时复用仍有任务的队列。落盘和上传共用一份 Protobuf 快照，响应返回后校验本地修改序号与服务端版本，遇到冲突重新拉取并复核待写入状态。"
      ],
      [
        "快捷设置的点击反馈与数据提交分离",
        "使用 Reanimated worklet 和 SharedValue 在 UI 线程预览选择，按操作序号匹配 React 确认结果。快速切换主题时，已接受的设置事件仍按顺序分发，界面只绘制最终生效的主题。"
      ],
      [
        "缩小全屏导航的刷新范围",
        "出口提示使用原始米级距离，文字组件订阅格式化后的显示值。将路况色块和图标与动态进度分开，进度通过平移与裁剪更新。组件对照中仅推进进度 60 次，色块和图标的遍历量分别由 360 项降至 0，车标和进度遮罩位置逐次一致。"
      ],
      [
        "动画回放验证透明度与启停状态",
        "超速箭头仅在透明度档位变化或恢复显示的首帧写入。以 60 Hz 回放同一段 9 秒输入，赋值尝试由 1,620 次减至 270 次，减少 83.3%。含跳帧、恢复显示和减少动态效果在内的 594 个检查点，透明度与启停状态均与原版一致。"
      ]
    ]
  },
  "mona": {
    "platform": "Mona车机  /  Android",
    "title": "Mona车机导航与车辆状态同步",
    "summary": "负责主辅路及桥上桥下人工纠偏、中控与仪表逐向导航同步、车控信号处理、微信目的地接收和泊车转场。参与车机长时间运行下的内存与卡顿排查，开发批量解析原生内存分配栈及回放泊车数据的工具。",
    "sections": [
      [
        "主辅路与桥上桥下纠偏独立维护",
        "两类纠偏事件可能早于导航视图绑定到达。导航 SDK 分类缓存最新有效事件，视图完成绑定后分别补发。将算路开始、成功和失败回调与当前视图解耦，避免切换到全景影像后丢失结果。纠偏成功时向定位 SDK 同步路线和结果，失败时恢复原选中项并结束加载。"
      ],
      [
        "中控与仪表逐向导航（TBT）同步",
        "转向码和剩余距离来自独立回调。任一字段更新时，SDK 将新值与另一字段的最近值合成一条指令。宿主通过 HandlerThread 串行调用 CarPropertyManager 写入车辆属性。进入地库时清空仪表提示并暂停常规更新，驶出后补发当前指令，停导时清除残留信息。"
      ],
      [
        "车控信号驱动三维与环境感知车模",
        "通过 LiveData 订阅车辆状态，结合挡位与车速确定车轮转向。地图初始化时主动读取门窗和灯光状态，解决桌面进程重启后仅靠增量通知无法恢复车模的问题。制动灯直接读取实际灯态，覆盖松开加速踏板触发能量回收的场景。"
      ],
      [
        "微信目的地从手机传至车机",
        "将手机下发的目的地解析为 POI，经系统通知和 PendingIntent 传递。用户从通知中心重新打开时，恢复目的地确认弹窗。点击导航时重新判断地图状态，已有导航任务则进入多路线选择页，其他状态直接发起算路。"
      ],
      [
        "自动泊车（APA）与全景影像（AVM）切换",
        "按起止场景分别配置地图中心、缩放、俯仰角和车模位置。分屏拖动时按进度插值车模横向偏移，布局稳定后校正视野。换挡打断转场时，在取消路径中同步结束面板动画并通知转场完成，避免全景影像等待原动画结束。"
      ],
      [
        "按动态库分析原生内存分配",
        "团队开展了两轮各约 13 小时的导航实验。第二轮 Java 堆基本稳定，原生内存持续增长。我接入分配采样工具，使用 Python 和 ADB 批量提取快照，结合匹配版本的符号文件还原调用栈，按动态库聚合分配次数及字节数，用于对比不同版本的定位库。"
      ],
      [
        "主线程消息积压与高频车控输入",
        "通过 Looper 分发耗时、消息队列积压和线程 CPU 采样区分单条消息执行过慢与高频消息堆积。对方向盘转角信号，在投递至主线程前限频，进入主线程后再比较角度，仅当数值变化时刷新车模。"
      ]
    ]
  },
  "charging": {
    "platform": "XIAOJU CHARGING  /  ANDROID",
    "title": "小桔充电自驾导航接入与包体优化",
    "summary": "完成小桔充电 Android 端充电站导航接入，负责宿主服务适配、导航状态回传及 SDK 兼容升级。参与包体分析与依赖精简，接入导航后的 APK 从约 80 MB 减至 68 MB。",
    "sections": [
      [
        "通过 SPI 对接宿主服务",
        "业务应用与导航 SDK 使用的基础库版本不同。联调阶段对比依赖冲突后，项目采用司机端自驾导航 SDK。我通过 SPI 提供账号、城市与业务来源等上下文，将当前位置与充电站 POI 编码为 URI，调起全屏导航。"
      ],
      [
        "导航事件回传与主动退出分离",
        "Presenter 将剩余距离、算路失败及自动到达结果回调给导航 Fragment，再经 EventBus 统一分发给宿主。自动到达事件在导航页关闭前发出，业务主动结束导航则调用独立的退出 API，避免页面销毁与事件投递顺序冲突。"
      ],
      [
        "按依赖来源拆解 APK 增量",
        "未接入时 APK 约 50 MB，接入自驾导航后约 80 MB。我按依赖来源梳理原生库、TTS 语音资源和语音助手模块。项目保留导航播报能力，移除未使用的语音助手依赖，裁剪后 APK 约 68 MB。"
      ],
      [
        "SDK 升级及兼容性验证",
        "配合业务端升级至目标 API 35，核对定制版本与导航 SDK 的依赖差异，联调行中导航和引导标签位置。为调试包接入模拟定位，复现行中快捷设置弹出时的画面跳动，并修复相关界面问题。"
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
dialog.querySelectorAll('.dialog-close, .return-projects').forEach(button => {
  button.addEventListener('click', () => dialog.close());
});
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
