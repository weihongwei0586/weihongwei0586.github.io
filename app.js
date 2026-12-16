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
  },
  "hongkong": {
    "platform": "香港司机端  /  Android",
    "title": "繁体中文与英文导航适配",
    "summary": "香港司机端支持在应用内切换繁体中文和英文。我负责地图 SDK 侧的语言分发、组件适配与版本联调，并将香港业务的途经点手动确认策略接入导航引擎。",
    "sections": [
      [
        "应用语言优先于系统语言",
        "地图 SDK 初始化时读取宿主传入的语言，运行期间监听语言变更广播。重复初始化时避免重复注册监听，将 zh-HK 或 en-US 统一传给检索、地图、导航引导、设置和问题上报组件。"
      ],
      [
        "切换语言后同步更新检索参数",
        "城市列表、地址联想、关键词检索和逆地理编码共用地图 SDK 的语言配置。逆地理编码复用请求参数对象，我在每次发送前重新写入语言码，避免界面切换为英文后仍返回繁体中文地址。"
      ],
      [
        "在组件内加载指定语言的资源",
        "应用语言与系统 Locale 不一致时，复制当前 Configuration，设置目标语言并通过 createConfigurationContext 获取局部资源。地图组件按该配置读取字符串和图片，不修改宿主的全局配置。"
      ],
      [
        "处理英文标记与中文标记的宽度差异",
        "起终点、高速出入口和昼夜模式控件按语言选择图标。绘制超速提示时，通过 Paint.measureText 测量文本实际宽度，超过可用区域后按比例缩小字号，避免英文提示被裁切。"
      ],
      [
        "分开处理接近途经点和确认到达",
        "车辆进入围栏时可先提示司机，是否完成该途经点由司机确认。我将宿主的到达策略从送驾 Presenter 传入算路请求，再由导航适配器转换为引擎参数，保留其他业务原有的到达规则。"
      ]
    ]
  },
  "bus": {
    "platform": "网约公交司机端  /  Android",
    "title": "多站点算路与等驾地图",
    "summary": "网约公交的站点会随订单变化，司机在等驾时还需要查看乘客位置。我负责地图 SDK 接入、站点导航、联调路测和版本交付。",
    "sections": [
      [
        "让路线规划识别车型与站点所在道路",
        "相邻道路上的站点可能只有很小的坐标差异。除经纬度外，我将站点的道路 Link ID 传入算路请求，并通过业务接口接收车长，为导航引擎匹配道路和选择路线提供依据。"
      ],
      [
        "区分中途到站与整段行程结束",
        "在主线程处理站序变更，按新顺序重新算路并保留当前视野。轻导航优先展示下一途经站，无剩余途经站时改用终点。将中途到站与到达终点分开回调，业务端可据此更新站点进度和行程状态。"
      ],
      [
        "控制等驾标记和视野更新",
        "根据乘客与上车站点的距离判断是否展示头像和气泡，定位数据过期时将标记置灰。司机拖动地图后暂停自动缩放，避免下一次位置更新将视野拉回车辆附近。"
      ],
      [
        "验证围栏显示并交付原生库升级",
        "针对驶出运营区域时的提示弹窗和独立地图页，制作多边形围栏示例，配合联调车辆标记、气泡显隐和视野边距。迁移至 NDK 26 时，重新编译底图及导航原生库并交付业务集成。"
      ]
    ]
  },
  "enterprise": {
    "platform": "客企司机端  /  Android",
    "title": "拼车途经点修复与 Android 兼容性",
    "summary": "为客企司机端维护地图与导航 SDK，修复途经点丢失和部分旧机型的导航闪退，并配合业务应用升级目标 Android 版本。",
    "sections": [
      [
        "按导航节点读取实际目标坐标",
        "等驾和行中两个 Presenter 原先从 POI 读取坐标，部分拼车订单的途经点因此缺失。我将两处取值统一为导航节点的实际目标坐标，使两种场景按相同的数据构造途经点。"
      ],
      [
        "从算路回调追踪到 Toast 窗口异常",
        "Android 7.1 设备在算路返回后闪退，常规崩溃日志没有业务调用栈。我在问题设备上对照开启和关闭自定义 Toast 的结果，结合系统窗口日志确认异常发生在提示展示阶段。"
      ],
      [
        "将兼容处理限制在提示组件内",
        "Toast 的窗口操作通过 Handler 异步执行，调用 show() 时捕获异常无法覆盖后续消息。我在提示组件中处理消息分发阶段的 BadTokenException，避免为这一个兼容问题引入整套优化框架。"
      ],
      [
        "适配 Android 14 的广播注册要求",
        "配合宿主升级至目标 API 34，检索组件在 Android 13 及以上使用 RECEIVER_NOT_EXPORTED 注册应用内广播，低版本沿用原注册方式。同时解除导航设置对蓝牙客户端的直接依赖，在 Gradle 中排除非必需的传递依赖。"
      ]
    ]
  },
  "hitch": {
    "platform": "顺风车车主  /  Android · HarmonyOS · React Native",
    "title": "拼车场景的多路线交互与语音控制",
    "summary": "顺风车车主需要在多张地图间切换，还要在行中查看拼车路线和途经点。我负责鸿蒙选路与全览交互、Android 多实例管理，以及跨端设置和订单状态的桥接。",
    "sections": [
      [
        "恢复首次进入选路页时的折线点击",
        "地图加载、选路状态切换与路线绘制的时序并不固定。鸿蒙端先保存折线点击监听，在进入选路和折线重绘后绑定到当前路线对象，停导时清空监听，避免重绘后仍由旧对象接收事件。"
      ],
      [
        "让司机在全览状态下比较路线",
        "进入拼车全览时暂停自动归位，按剩余折线、下一途经点和终点共同计算视野。司机操作地图时重置选路面板倒计时，打开设置时退出选路，避免两层面板相互遮挡。"
      ],
      [
        "按栈顶实例恢复语音播报",
        "在 Android 端将 MapView 与导航适配器配对入栈。没有车导适配器的地图页也可占据栈位。页面收到 onResume 时先校验栈顶归属，避免底层驾车导航恢复后与前台步行导航同时播报。"
      ],
      [
        "按订单类型配置快捷操作",
        "通过 TurboModule 将司机和业务上下文传入原生设置模块，按当前订单阶段控制全览与归位按钮。拼车只剩最后一单时，按该阶段的交互规则调整多路线入口。"
      ]
    ]
  },
  "ground": {
    "platform": "无人车地勤司机端  /  React Native · Android",
    "title": "多站点任务导航与跨端事件回传",
    "summary": "为无人车地勤司机使用的移动端应用接入地点检索和驾车导航。复用已有的跨端地图组件，按地勤任务的站序调整距离计算、地图标记和事件回传。",
    "sections": [
      [
        "修正下一站的剩余距离",
        "联调时发现，即使任务包含途经点，业务收到的剩余距离（EDA）仍指向最终目的地。原因是复用的送驾流程将下一站索引固定为无途经点。我改为按业务下发的途经点列表初始化索引，有中间站时取下一站，列表为空时回退到终点。"
      ],
      [
        "区分首次算路失败与行中重算失败",
        "在首次算路结束后清除首算标记。首次失败时，由 Android 原生桥按地图实例回传导航错误码和引擎错误信息，业务页面据此处理导航启动失败，后续重算沿用行中事件。"
      ],
      [
        "分开发送途经点和终点事件",
        "在 React Native 组件内单独分发途经点数据和终点到达通知。终点回调不依赖途经点附加字段，最后一站缺少扩展数据时仍可通知上层结束当前任务。"
      ],
      [
        "联调地点检索与地图标记",
        "排查检索组件自动链接和城市列表加载问题，核对选点结果传入算路请求时的 POI 标识。更新站序时先清理旧标记，再按点位类型和顺序设置图标与层级，区分任务起点和途经点。"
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
