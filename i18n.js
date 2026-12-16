// Trusted, local translations. Chinese remains readable before JavaScript loads.
const portfolioCopy = {
  "zh": {
    "page.title": "魏宏伟｜地图导航与车载系统",
    "skip": "跳转到主要内容",
    "map.title": "项目导航",
    "map.open": "查看详情",
    "nav.projects": "代表项目",
    "nav.about": "关于我",
    "nav.experience": "工作经历",
    "nav.expertise": "技术栈",
    "nav.contact": "联系我",
    "hero.role": "高级 Android 开发工程师",
    "hero.title": "魏宏伟<span>地图导航与车载系统</span>",
    "hero.description": "我在滴滴负责香港司机端和国内网约公交司机端的地图研发，主要设计和开发 Android、鸿蒙与 React Native 导航 SDK。在 Mona车机项目中，我负责人工纠偏、仪表导航、车模联动和手车互联等功能。",
    "hero.work": "查看项目",
    "hero.about": "工作经历",
    "projects.title": "代表项目",
    "projects.all": "全部项目",
    "projects.mockup": "界面示意",
    "android.visual.title": "正在前往上车点",
    "android.visual.stages": "接驾路线保持原样",
    "android.visual.state": "已更新下车点",
    "android.meta": "司机端地图导航",
    "android.title": "订单动态改点与分段算路 <span>终点快照、轨迹匹配与地图增量渲染</span>",
    "android.summary": "接驾与送驾使用独立的目标点，乘客修改下车点时仅重算受影响的路段。司乘碰面场景下，定位匹配使用完整步行轨迹，地图按路段索引增量裁剪，支持折返时恢复已走路段。",
    "android.tag.instances": "POI 快照",
    "android.tag.state": "分段算路",
    "android.tag.markers": "司乘碰面",
    "harmony.meta": "导航实例管理",
    "harmony.title": "多实例导航与事件隔离 <span>ArkUI 页面栈、异步绑定与回调重入</span>",
    "harmony.summary": "原生与 React Native 页面共用导航实例栈。将地图绑定、引擎激活及订单事件分开管理，避免异步加载顺序影响播报权限，保留后台订单的到达上报。",
    "harmony.tag": "回调隔离",
    "react.meta": "跨端导航 SDK",
    "react.title": "跨端导航 SDK 与渲染优化 <span>多运行时桥接、设置同步与动画调度</span>",
    "react.summary": "开发导航设置 SDK，以快照和版本校验处理并发写入。全屏导航按显示值订阅距离，保留米级引导判断。以 60 Hz 回放 9 秒动画，超速箭头透明度赋值尝试减少 83.3%。",
    "react.tag": "渲染优化",
    "about.title": "关于我",
    "about.intro": "2022 年毕业于南京大学计算机技术专业，获硕士学位。曾在新浪微博参与 Android 基础框架迁移和构建发布。2023 年加入滴滴地图事业部，先后参与 Mona车机地图、司机端原生导航及跨端 SDK 研发。",
    "about.scope": "我的工作涉及地图应用与导航 SDK 两层。应用侧负责订单状态、地图交互和车控信号的处理。SDK 侧主要解决地图异步加载、导航实例切换、跨端事件分发和设置持久化中的时序问题。",
    "experience.title": "工作经历与教育",
    "career.current": "在职",
    "career.didi.time": "2023.04 — 至今<span>北京</span>",
    "career.didi.company": "滴滴出行 <span>地图事业部</span>",
    "career.didi.role": "高级 Android 开发工程师",
    "career.didi.body": "负责司机端接驾、送驾、巡航与热点推荐，参与原生与跨端导航实例管理，开发 React Native 导航设置 SDK。此前负责 Mona车机的导航纠偏、仪表诱导、车模联动及手车互联，参与内存增长和主线程卡顿排查。",
    "career.didi.navigation": "地图导航与巡航",
    "career.didi.vehicle": "车机与稳定性",
    "career.weibo.time": "2022.07 — 2023.04<span>北京</span>",
    "career.weibo.company": "新浪微博 <span>微博产品部</span>",
    "career.weibo.role": "初级移动端开发工程师",
    "career.weibo.body": "参与微博 Android 主端基础框架迁移，排查版本兼容性问题，协助完成日常构建、发版和灰度验证。",
    "career.weibo.infrastructure": "基础架构",
    "career.weibo.release": "构建发版",
    "career.weibo.compatibility": "兼容性排查",
    "education.nju.name": "南京大学",
    "education.nju.degree": "计算机技术 · 硕士",
    "education.nju.grade": "均分 88.76 · Top 20%",
    "education.nju.practice": "Python / PyTorch 强化学习实践",
    "education.nnu.name": "南京师范大学",
    "education.nnu.degree": "计算机科学与技术 · 本科",
    "education.honors": "国家奖学金<br>全国大学生数学建模竞赛江苏省一等奖<br>英语 CET-6 · 545",
    "impact.build.title": "司机端 Debug 构建提速",
    "impact.build.body": "完成司机主端 Jenkins 构建环境迁移，缩短日常调试包的构建时间。",
    "impact.apk.title": "小桔充电安装包缩减约 12 MB",
    "impact.apk.body": "分析 TTS 资源、语音助手及原生库占用，参与裁剪可选依赖。",
    "impact.ownership.unit": "项业务",
    "impact.ownership.title": "地图客户端研发负责人",
    "impact.ownership.body": "负责香港司机端和国内网约公交司机端的地图接入、联调路测与上线维护。",
    "expertise.title": "技术与工具",
    "expertise.android.title": "地图性能诊断",
    "expertise.android.body": "以 Looper 消息分发耗时、队列积压和线程 CPU 采样区分主线程阻塞与高频事件堆积。按动态库聚合分配栈，跟踪原生内存增长。",
    "expertise.harmony.title": "导航界面与日夜模式",
    "expertise.harmony.body": "自动模式下，底图、导航提示和设置面板随当地日出日落同步切换。系统单独保留用户选择的模式，避免自动切换覆盖个人偏好。",
    "expertise.react.title": "原生桥接与设置同步",
    "expertise.react.body": "通过 TurboModule 和 CodeGen 对接原生页面栈，按运行时和页面标识路由事件。使用 Protobuf 快照、串行写入和版本校验处理并发修改。",
    "expertise.ai.title": "分析工具与构建发布",
    "expertise.ai.body": "用 Python 和 ADB 批量处理内存快照，通过 Jenkins 构建并分发调试包。跨仓库排查时，借助 Codex 和 Claude Code 阅读代码，再对照实际依赖版本和设备日志核实。",
    "contact.title": "联系我",
    "contact.body": "欢迎来信交流地图导航、跨端开发和车载交互。",
    "contact.email": "发送邮件 <span aria-hidden=\"true\">↗</span>",
    "contact.copy": "，复制邮箱地址",
    "footer.credits": "图标来源",
    "dialog.contact": "邮件交流",
    "page.description": "魏宏伟，滴滴高级 Android 开发工程师。地图与导航 SDK、Mona车机、香港司机端、网约公交、客企司机端、顺风车车主、无人车地勤司机端和小桔充电的技术案例。",
    "aria.home": "魏宏伟，返回首页",
    "aria.navigation": "主导航",
    "aria.filter": "按平台或业务筛选项目",
    "aria.android": "查看 Android 订单改点与司乘碰面案例",
    "aria.harmony": "查看鸿蒙导航多实例与语音交接案例",
    "aria.react": "查看跨端导航设置与渲染优化案例",
    "aria.education": "教育背景",
    "aria.impact": "工程成果",
    "aria.top": "返回顶部",
    "aria.close": "关闭项目详情",
    "menu.open": "展开导航",
    "menu.close": "关闭导航",
    "language.label": "选择语言 / Language",
    "copy.success": "邮箱已复制，期待你的消息。",
    "copy.error": "可选中上方邮箱手动复制，或点击「发送邮件」。",
    "filter.all": "共 {count} 个项目",
    "filter.platform": "当前项目 · {platform}",
    "person.name": "魏宏伟",
    "about.photoAlt": "魏宏伟与小狗在户外的合影",
    "handoff.title": "打开热力图后",
    "handoff.native": "原生热力图",
    "handoff.rn": "跨端巡航",
    "handoff.active": "引擎运行",
    "handoff.paused": "引擎暂停",
    "replay.title": "超速箭头透明度赋值尝试次数",
    "replay.before": "优化前",
    "replay.after": "优化后",
    "replay.note": "60 Hz · 9 秒动画回放",
    "replay.match": "594 个检查点结果一致",
    "mona.meta": "车载导航与车辆信号",
    "mona.title": "中控与仪表导航同步 <span>人工纠偏、三维车模、手车互联与性能分析</span>",
    "mona.summary": "将转向码和距离合并为仪表指令，串行写入车辆属性。负责主辅路及桥上桥下纠偏、车控信号与三维车模联动、微信目的地下发和泊车转场，并开发原生内存分配栈分析工具。",
    "aria.mona": "查看 Mona车机仪表导航、人工纠偏和性能分析",
    "mona.label": "Mona车机",
    "charging.label": "小桔充电",
    "charging.name": "小桔充电",
    "charging.meta": "自驾导航 SDK 接入",
    "charging.title": "充电站导航接入与包体优化 <span>宿主服务适配、行程事件回传与依赖裁剪</span>",
    "charging.summary": "通过 SPI 对接宿主服务，以 URI 传递起终点 POI。导航 SDK 经 EventBus 回传剩余距离、算路错误和到达事件。移除非必需的语音助手依赖后，APK 从约 80 MB 减至 68 MB。",
    "aria.charging": "查看小桔充电自驾导航接入及包体优化",
    "apk.chart": "小桔充电 · APK 体积对比",
    "apk.base": "接入前",
    "apk.full": "接入自驾导航后",
    "apk.slim": "裁剪语音助手依赖后",
    "career.integration": "负责香港司机端双语地图和网约公交多站点导航。为客企司机端修复拼车途经点缺失和旧机型闪退，开发顺风车车主选路交互，为无人车地勤司机端接入分段导航，为小桔充电接入充电站导航。",
    "dialog.back": "返回作品集",
    "hongkong.label": "香港司机端",
    "hongkong.name": "香港司机端",
    "hongkong.meta": "繁中与英文导航",
    "hongkong.key": "双语地点检索示意",
    "hongkong.title": "香港司机端的双语导航 <span>应用内语言切换、地图标记与途经点确认</span>",
    "hongkong.summary": "负责香港司机端地图研发。将宿主应用的语言设置同步给地点检索、行中引导、导航设置和问题上报。应用与手机系统语言不同时，地图组件仍按司机选择的语言加载文案和图标。",
    "aria.hongkong": "查看香港司机端 · 繁体中文与英文导航适配",
    "bus.label": "网约公交",
    "bus.name": "网约公交司机端",
    "bus.meta": "多站点导航",
    "bus.visual": "运营围栏示意",
    "bus.key": "站点与车辆位置",
    "bus.title": "按站序算路与到站引导 <span>车长参数、站点匹配和等驾视野</span>",
    "bus.summary": "负责网约公交司机端地图研发。算路时传入车长和站点所在道路的 Link ID，分别处理途经站与终点的到达事件。站序变更时保留地图视野，等驾时按乘客与站点的距离筛选位置标记。",
    "aria.bus": "查看网约公交司机端 · 多站点算路与等驾地图",
    "enterprise.label": "客企司机端",
    "enterprise.name": "客企司机端",
    "enterprise.meta": "导航兼容性",
    "enterprise.stage0": "算路结果提示",
    "enterprise.stage1": "主线程消息",
    "enterprise.stage2": "窗口异常处理",
    "enterprise.title": "拼车途经点与旧机型兼容 <span>导航节点坐标、Toast 窗口异常与依赖管理</span>",
    "enterprise.summary": "修复拼车行程中途经点缺失的问题，统一等驾和行中页面读取导航坐标的逻辑。在 Android 7.1 真机上复现算路完成后的闪退，将问题定位到自定义 Toast 的窗口令牌失效。",
    "aria.enterprise": "查看客企司机端 · 拼车途经点修复与 Android 兼容性",
    "hitch.label": "顺风车车主",
    "hitch.name": "顺风车车主",
    "hitch.meta": "拼车选路",
    "hitch.visual": "多路线全览示意",
    "hitch.key": "下一途经点与终点",
    "hitch.title": "拼车选路与多实例导航 <span>折线点击、全览视野和语音播放权</span>",
    "hitch.summary": "修复鸿蒙首次打开选路页时点击路线无响应的问题，让全览视野同时覆盖剩余路线、下一途经点与终点。Android 端按地图实例栈管理导航激活状态，避免被覆盖的页面恢复播报。",
    "aria.hitch": "查看顺风车车主 · 拼车场景的多路线交互与语音控制",
    "ground.label": "无人车地勤司机端",
    "ground.name": "无人车地勤司机端",
    "ground.meta": "多站点任务导航",
    "ground.visual": "至下一途经点",
    "ground.key": "后续路段示意",
    "ground.title": "地勤任务的分段距离回传 <span>途经点索引、到达事件与首算失败回调</span>",
    "ground.summary": "修复多站点任务始终返回终点距离的问题。按途经点列表设置导航索引，有途经点时回传到下一站的剩余距离，无途经点时回传到终点的距离。首次算路失败由原生桥单独通知业务页面。",
    "aria.ground": "查看无人车地勤司机端 · 多站点任务导航与跨端事件回传"
  },
  "en": {
    "page.title": "Hongwei Wei | Navigation SDKs and in-car systems",
    "skip": "Skip to main content",
    "map.title": "Project map",
    "map.open": "View project",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.expertise": "Expertise",
    "nav.contact": "Contact",
    "hero.role": "Senior Android Engineer",
    "hero.title": "Hongwei Wei<span>Mobile navigation &amp; in-car maps</span>",
    "hero.description": "I lead map integration for DiDi’s Hong Kong driver app and on-demand bus service in mainland China. I develop navigation SDKs for Android, HarmonyOS and React Native. My work on Mona’s in-car maps included road corrections, instrument cluster guidance and phone-to-car routing.",
    "hero.work": "View projects",
    "hero.about": "Experience",
    "projects.title": "Selected projects",
    "projects.all": "All projects",
    "projects.mockup": "Concept view",
    "android.visual.title": "Heading to pickup",
    "android.visual.stages": "Pickup route unchanged",
    "android.visual.state": "Drop-off updated",
    "android.meta": "Driver navigation",
    "android.title": "Route updates during pickup <span>Destination snapshots, map matching and rendering</span>",
    "android.summary": "Separating the pickup target from the trip destination lets the app recalculate one leg without interrupting the other. Map matching retains the full walking path, while the renderer clips the visible polyline by segment index.",
    "android.tag.instances": "POI snapshots",
    "android.tag.state": "Route legs",
    "android.tag.markers": "Rider tracking",
    "harmony.meta": "Navigation handoff",
    "harmony.title": "Navigation across multiple maps <span>ArkUI lifecycle, binding and reentrant callbacks</span>",
    "harmony.summary": "A shared navigation stack coordinates native and React Native screens. Binding a map no longer grants it audio control. Covered screens continue to report arrivals while the active session handles voice guidance.",
    "harmony.tag": "Event isolation",
    "react.meta": "Cross-platform SDK",
    "react.title": "Cross-platform navigation SDKs <span>Runtime isolation, settings and animation scheduling</span>",
    "react.summary": "I built a settings SDK with revision checks for concurrent edits. Navigation alerts retain meter-level precision while the UI subscribes to display values. In a nine-second replay at 60 Hz, attempted opacity writes for speed warnings fell by 83.3%.",
    "react.tag": "Rendering",
    "about.title": "About me",
    "about.intro": "I earned a master’s in Computer Technology at Nanjing University in 2022 and worked on the Android framework and release process at Weibo. I joined DiDi Maps in 2023, working first on Mona’s in-car maps and later on driver navigation and cross-platform SDKs.",
    "about.scope": "I work on both the applications and their navigation SDKs. In the apps, I handle trip state, map interactions and vehicle signals. In the SDKs, I focus on how maps load, how sessions transfer control and how settings survive asynchronous updates.",
    "experience.title": "Experience & education",
    "career.current": "CURRENT",
    "career.didi.time": "2023.04 — Present<span>Beijing</span>",
    "career.didi.company": "DiDi <span>Maps division</span>",
    "career.didi.role": "Senior Android Engineer",
    "career.didi.body": "I develop pickup and trip routing, cruise navigation and demand maps. I helped design the shared navigation stack and built the React Native settings SDK. Earlier, I implemented road corrections, cluster guidance and phone-to-car routing for Mona and investigated native memory growth and UI stalls.",
    "career.didi.navigation": "Maps, navigation & cruising",
    "career.didi.vehicle": "In-vehicle integration & reliability",
    "career.weibo.time": "2022.07 — 2023.04<span>Beijing</span>",
    "career.weibo.company": "Sina Weibo <span>Weibo product division</span>",
    "career.weibo.role": "Junior Mobile Engineer",
    "career.weibo.body": "I helped migrate the core framework of Weibo’s Android app, investigated compatibility issues and verified builds during staged rollouts.",
    "career.weibo.infrastructure": "Infrastructure",
    "career.weibo.release": "Builds & releases",
    "career.weibo.compatibility": "Compatibility debugging",
    "education.nju.name": "Nanjing University",
    "education.nju.degree": "Master’s · Computer Technology",
    "education.nju.grade": "Average score 88.76 · Top 20%",
    "education.nju.practice": "Reinforcement learning with Python / PyTorch",
    "education.nnu.name": "Nanjing Normal University",
    "education.nnu.degree": "Bachelor’s · Computer Science & Technology",
    "education.honors": "National Scholarship<br>First Prize, Jiangsu — China Undergraduate Mathematical Contest in Modeling<br>CET-6 English · 545",
    "impact.build.title": "Faster driver app debug builds",
    "impact.build.body": "I migrated the Jenkins build environment used to produce debug builds for DiDi’s main driver app.",
    "impact.apk.title": "Smaller APK for Xiaoju Charging",
    "impact.apk.body": "I profiled speech assets and native libraries and helped remove optional voice assistant dependencies.",
    "impact.ownership.unit": "services",
    "impact.ownership.title": "Map integration lead",
    "impact.ownership.body": "I lead map integration, road testing and support for the Hong Kong driver app and the on-demand bus service in mainland China.",
    "expertise.title": "Tools & technologies",
    "expertise.android.title": "Map performance",
    "expertise.android.body": "I use Looper timings, queue depth and per-thread CPU samples to distinguish a blocked main thread from an event backlog. I group allocation stacks by shared library to track native memory growth.",
    "expertise.harmony.title": "Navigation themes",
    "expertise.harmony.body": "In automatic mode, the map, directions and settings panel switch themes at local sunrise and sunset. The driver’s saved preference stays on Auto.",
    "expertise.react.title": "Native modules and settings",
    "expertise.react.body": "I use TurboModule and CodeGen to route native events by runtime and screen ID. Protobuf snapshots, serialized writes and revision checks protect concurrent edits.",
    "expertise.ai.title": "Diagnostics and builds",
    "expertise.ai.body": "I use Python and ADB to process memory snapshots and Jenkins to distribute debug builds. When tracing calls across repositories with Codex and Claude Code, I check the installed dependencies and device logs.",
    "contact.title": "Get in touch",
    "contact.body": "I welcome questions about navigation SDKs, cross-platform development and in-car interfaces.",
    "contact.email": "Send an email <span aria-hidden=\"true\">↗</span>",
    "contact.copy": ", copy email address",
    "footer.credits": "Icon credits",
    "dialog.contact": "Email me",
    "page.description": "Hongwei Wei, senior Android engineer at DiDi. Navigation SDKs, Mona in-car maps, driver apps for Hong Kong, on-demand buses, enterprise fleets and Hitch, plus ground crew navigation and Xiaoju Charging.",
    "aria.home": "Hongwei Wei, back to home",
    "aria.navigation": "Main navigation",
    "aria.filter": "Filter projects by platform or service",
    "aria.android": "Read about pickup routing and rider tracking on Android",
    "aria.harmony": "Read about navigation handoffs on HarmonyOS",
    "aria.react": "Read about React Native settings and rendering",
    "aria.education": "Education",
    "aria.impact": "Engineering impact",
    "aria.top": "Back to top",
    "aria.close": "Close project details",
    "menu.open": "Open navigation",
    "menu.close": "Close navigation",
    "language.label": "Language / 选择语言",
    "copy.success": "Email address copied. I look forward to hearing from you.",
    "copy.error": "Select the address to copy it manually, or choose “Send an email”.",
    "filter.all": "Showing all {count} projects",
    "filter.platform": "Showing the {platform} project",
    "person.name": "Hongwei Wei",
    "about.photoAlt": "Hongwei Wei outdoors with a dog",
    "handoff.title": "When the heatmap opens",
    "handoff.native": "Native heatmap",
    "handoff.rn": "React Native cruise",
    "handoff.active": "Running",
    "handoff.paused": "Paused",
    "replay.title": "Attempted opacity writes",
    "replay.before": "Before",
    "replay.after": "After",
    "replay.note": "60 Hz · 9 s replay",
    "replay.match": "All 594 checkpoints matched",
    "mona.meta": "In-car navigation",
    "mona.title": "Turn guidance across two displays <span>Road corrections, vehicle data and native memory</span>",
    "mona.summary": "I paired asynchronous turn and distance events for the instrument cluster. I also implemented manual road corrections, vehicle signal updates, WeChat destination routing and parking transitions, and built tools to profile native allocations.",
    "aria.mona": "Read about Mona in-car navigation and vehicle integration",
    "mona.label": "Mona In-Car",
    "charging.label": "EV charging",
    "charging.name": "Xiaoju Charging",
    "charging.meta": "SDK integration",
    "charging.title": "Navigation to charging stations <span>Host services, trip events and APK size</span>",
    "charging.summary": "I integrated the driving SDK with host services through SPI, passed route endpoints by URI and exposed trip events through EventBus. Removing optional voice assistant dependencies reduced the integrated APK from about 80 MB to 68 MB.",
    "aria.charging": "Read about navigation and APK size in Xiaoju Charging",
    "apk.chart": "Xiaoju Charging · APK size",
    "apk.base": "Before integration",
    "apk.full": "With navigation",
    "apk.slim": "After dependency removal",
    "career.integration": "I lead map integration for Hong Kong drivers and on-demand buses. I fixed waypoint and compatibility issues in the enterprise driver app, implemented route selection for Hitch and integrated navigation for ground crew drivers and Xiaoju Charging.",
    "dialog.back": "Back to portfolio",
    "hongkong.label": "HK Driver",
    "hongkong.name": "Hong Kong Driver",
    "hongkong.meta": "Bilingual navigation",
    "hongkong.key": "Bilingual search example",
    "hongkong.title": "Navigation in two languages <span>App locale, map labels and stop confirmation</span>",
    "hongkong.summary": "I lead map integration for DiDi’s Hong Kong driver app. Search, guidance, settings and reporting follow the driver’s choice of Traditional Chinese or English, even when the phone uses a different language.",
    "aria.hongkong": "Read about Hong Kong Driver · Traditional Chinese and English navigation",
    "bus.label": "On-demand Bus",
    "bus.name": "On-demand Bus",
    "bus.meta": "Multi-stop routing",
    "bus.visual": "Service area example",
    "bus.key": "Stops and vehicle",
    "bus.title": "Routing for changing stop lists <span>Vehicle length, road links and pickup maps</span>",
    "bus.summary": "I lead map integration for the bus driver app. Routing requests carry vehicle length and a road link ID for each stop. The app distinguishes intermediate stops from the final destination and preserves the driver’s map view when stops change.",
    "aria.bus": "Read about On-demand Bus · Multi-stop routes and pickup maps",
    "enterprise.label": "Enterprise",
    "enterprise.name": "Enterprise Driver",
    "enterprise.meta": "Android compatibility",
    "enterprise.stage0": "Route notification",
    "enterprise.stage1": "Main thread",
    "enterprise.stage2": "Window error",
    "enterprise.title": "Missing stops and legacy devices <span>Waypoint coordinates, Toast windows and SDK dependencies</span>",
    "enterprise.summary": "I restored missing stops in shared trips by reading the same navigation coordinates before and during a trip. On Android 7.1, I traced a crash after routing to an invalid window token in a custom Toast.",
    "aria.enterprise": "Read about Enterprise Driver · Reliable waypoints and Android compatibility",
    "hitch.label": "Hitch Driver",
    "hitch.name": "DiDi Hitch Driver",
    "hitch.meta": "Carpool routing",
    "hitch.visual": "Route options example",
    "hitch.key": "Next stop and destination",
    "hitch.title": "Route choice for carpool drivers <span>Route taps, camera bounds and voice guidance</span>",
    "hitch.summary": "I restored route taps on first opening the HarmonyOS route picker and kept the next stop and destination visible in the overview. On Android, a map stack prevents a covered page from resuming voice guidance.",
    "aria.hitch": "Read about DiDi Hitch Driver · Route selection and voice guidance for carpool trips",
    "ground.label": "AV Ground Crew",
    "ground.name": "AV Ground Crew",
    "ground.meta": "Multi-stop navigation",
    "ground.visual": "To the next stop",
    "ground.key": "Later legs · example",
    "ground.title": "Distance to the next task stop <span>Waypoint indexing, arrival events and initial routing errors</span>",
    "ground.summary": "I fixed a distance callback that always reported the final destination. The app now reports distance to the next waypoint, then to the destination once no stops remain. The native bridge reports initial routing failures separately.",
    "aria.ground": "Read about AV Ground Crew · Multi-stop navigation for ground crew drivers"
  }
};

const projectDetailsEn = {
  "android": {
    "platform": "ANDROID  /  DRIVER NAVIGATION",
    "title": "Updating trip routes before pickup",
    "summary": "Separating the pickup target from the drop-off lets drivers continue to the pickup point while the app updates the second leg. Edits made while waiting also update the route, markers and camera bounds together.",
    "sections": [
      [
        "Avoid stale references after a trip update",
        "Replacing a trip object could leave the navigation layer reading the old address. I stored the pickup and drop-off separately and updated only the affected point. Routing, camera framing and guidance labels read a copy of the latest destination so changes made for one request cannot affect the next."
      ],
      [
        "Recalculate only the visible route legs",
        "A drop-off edit recalculates the second leg in the full trip view. In the pickup view, only stop and destination hints need refreshing. While the driver waits, trip events and navigation callbacks use a single handler to update the route, overlays and camera bounds."
      ],
      [
        "Keep map matching independent of polyline clipping",
        "Feeding a shortened polyline back into map matching shifted the segment indices when a rider doubled back. I retained the full geometry and clipped the visible path at the matched coordinate and segment. A lock protects geometry and progress updates. Invalid indices preserve the last frame, and unchanged geometry and progress skip a redraw."
      ],
      [
        "Reuse markers as demand changes",
        "The query center follows a point ahead of the vehicle until the driver pans it off screen. It then follows the visible map center. I canceled superseded requests and checked timestamps to discard late responses. Matching markers by coordinate preserves the selected hotspot and route when demand values change."
      ],
      [
        "Route events to the right map",
        "Trip, cruise and demand maps can coexist in one process. I bound each scene’s presenter and callbacks to its map and removed those bindings on exit. Scene identity determines event delivery, while the active navigation instance controls speech."
      ]
    ]
  },
  "harmony": {
    "platform": "HARMONYOS  /  ARKTS",
    "title": "Navigation session ownership on HarmonyOS",
    "summary": "A shared stack gives voice control to the visible map, regardless of load order. Covered screens can still report arrivals. I verified the handoff between React Native cruise navigation and the native demand map in device logs.",
    "sections": [
      [
        "Reserve stack order before the map loads",
        "I reserved an entry with a stable ID when a native screen appeared and attached the navigation adapter when its map was ready. For preloaded React Native screens, I used the screen anchor to check the top ArkUI destination and its visibility before granting control."
      ],
      [
        "Keep arrival handling independent of speech",
        "A covered trip screen still has to report arrival, notify the trip service and leave full-screen navigation. I checked the active session at playback time for engine speech, direct audio prompts and settings feedback."
      ],
      [
        "Guard against synchronous reentry",
        "An animation callback can start the waiting phase while the pickup phase is shutting down on the same map. A map ID alone cannot distinguish them. Each start advances a generation counter. Cleanup checks the generation again after the callback returns."
      ],
      [
        "Verify the handoff by engine instance",
        "I aligned screen events, stack changes and engine logs. Opening the native heatmap paused the React Native cruise engine. The original session resumed before heatmap teardown finished, so cleanup must recheck both the top entry and adapter identity."
      ],
      [
        "Keep automatic mode independent of the current theme",
        "The map, guidance widgets and settings panel share a theme determined by location and local sunrise and sunset. Storing that state separately from the driver’s preference preserves automatic mode across theme changes."
      ]
    ]
  },
  "react": {
    "platform": "REACT NATIVE  /  TYPESCRIPT",
    "title": "Navigation across React Native runtimes",
    "summary": "I built the settings SDK shared by the full settings screen and the in-trip panel. I also worked on native integration for driving and walking directions, including session ownership, concurrent preference edits and rendering under frequent location updates.",
    "sections": [
      [
        "Route activation events by runtime and screen ID",
        "Each bundle has its own JavaScript runtime. I defined the TurboModule interface with CodeGen and mapped screen IDs to native root views. On the Android main thread, the host checks Activity state, split-screen focus, Fragment occlusion and ReactContext ownership before sending a versioned activation event."
      ],
      [
        "Transfer control only when the new map is ready",
        "The current driving session retains its page authorization until the new map is ready. The old session must deactivate before the new one starts. A synchronous callback during deactivation triggers another binding and version check. Walking directions that arrive early wait for screen authorization."
      ],
      [
        "Preserve edits across account switches",
        "I isolated state by driver, service and product, then serialized disk writes by storage key. Switching back to an account reuses its pending queue. Local writes and uploads share a Protobuf snapshot. Revision checks protect newer edits, and server conflicts trigger a fresh read before applying changes."
      ],
      [
        "Decouple touch feedback from persistence",
        "A Reanimated worklet and SharedValue preview the selection on the UI thread. Sequence numbers match React acknowledgments to the latest interaction. Accepted changes still reach subscribers in order while the theme renderer applies only the final choice."
      ],
      [
        "Narrow subscriptions for live guidance",
        "Exit alerts use the raw distance in meters. Labels subscribe to formatted values. The traffic bar separates static segments and icons from a moving mask. Across 60 progress-only updates, segment and icon iterations each fell from 360 to zero, with identical vehicle and mask positions at every step."
      ],
      [
        "Verify animation state against identical inputs",
        "Speed warning arrows update opacity only on a level change or the first visible frame. In a nine-second replay at 60 Hz, attempted writes fell from 1,620 to 270, an 83.3% reduction. Opacity and playback state matched at all 594 checkpoints, including skipped frames, visibility changes and reduced motion."
      ]
    ]
  },
  "mona": {
    "platform": "Mona In-Car  /  Android",
    "title": "Mona in-car navigation and vehicle state",
    "summary": "I implemented manual road corrections, turn guidance across two displays, vehicle signal handling, phone-to-car routing and parking transitions. I also developed tools to analyze native allocations and replay parking data.",
    "sections": [
      [
        "Manual corrections for parallel and stacked roads",
        "The SDK caches the latest valid correction for each road type and replays both when the map view binds. I decoupled rerouting callbacks from the active view so a switch to the surround-view camera cannot strand the loading indicator. On success, the positioning SDK receives the route and result. On failure, the previous selection is restored."
      ],
      [
        "Turn-by-turn guidance on the instrument cluster",
        "Maneuvers and distances arrive independently. The SDK pairs each update with the most recent value of the other field. A HandlerThread serializes vehicle property writes through CarPropertyManager. Entering a parking garage clears the display and suspends regular updates. Exiting restores the latest instruction, and ending guidance clears it."
      ],
      [
        "Vehicle signals and the 3D model",
        "I observed live signals with LiveData and combined gear and speed to determine wheel rotation. Reading the current door, window and light states at startup restores the model after a launcher restart. Using the actual brake light signal also accounts for regenerative braking."
      ],
      [
        "Destinations sent from WeChat",
        "I converted each destination into a point of interest and passed it through an Android notification using PendingIntent. Reopening a notification restores the confirmation dialog. On confirmation, the app checks the current navigation state and either presents route choices or requests a new route."
      ],
      [
        "Automatic parking and the surround-view camera",
        "I coordinated the camera, 3D model and Android panels between driving and parking. Split-screen resizing interpolates the vehicle offset, then corrects the viewport when the layout settles. A gear change cancels the transition and signals completion so the camera can take over immediately."
      ],
      [
        "Tracing native allocations by shared library",
        "The team ran two navigation trials of about 13 hours each. In the second run the Java heap stayed nearly flat while native memory grew. I integrated allocation sampling and used Python and ADB to collect snapshots. Matching debug symbols resolved call stacks, which I grouped by library to compare allocation counts and bytes across positioning library versions."
      ],
      [
        "Distinguishing slow dispatch from queue buildup",
        "I compared Looper dispatch times with queue depth and per-thread CPU samples. For frequent steering updates, I throttled messages before posting them to the main thread, then checked whether the angle had changed before rendering the vehicle model."
      ]
    ]
  },
  "charging": {
    "platform": "XIAOJU CHARGING  /  ANDROID",
    "title": "Integrating navigation into Xiaoju Charging",
    "summary": "I integrated charging-station navigation on Android, connected host services and navigation events, and supported SDK upgrades. Our dependency review reduced the integrated APK from about 80 MB to 68 MB.",
    "sections": [
      [
        "Host services and route entry",
        "After comparing dependency conflicts with the host app, the team selected the driver navigation SDK. I implemented service provider interfaces for account, city and product context. A URI containing the origin and charging station POIs opens full-screen navigation."
      ],
      [
        "Separate trip events from exit commands",
        "The presenter sends remaining distance, routing failures and automatic arrival to the navigation Fragment. EventBus relays these events to the host. Arrival is delivered before the screen closes, while an explicit exit API lets the host stop navigation independently."
      ],
      [
        "Identify the sources of APK growth",
        "The app was about 50 MB before integration and 80 MB with navigation. I traced the size increase to native libraries, text-to-speech assets and the voice assistant. Removing the optional assistant dependencies while retaining spoken directions brought the APK to about 68 MB."
      ],
      [
        "SDK compatibility and debugging",
        "I supported the host app’s move to target API 35 by checking differences between its customized build and the navigation SDK, then verifying in-trip guidance and label placement. I enabled simulated location in debug builds and fixed a layout jump when the quick settings panel opened."
      ]
    ]
  },
  "hongkong": {
    "platform": "Hong Kong Driver  /  Android",
    "title": "Traditional Chinese and English navigation",
    "summary": "I integrated the app’s language selection into the map SDK and adapted text and icons for both languages. I also implemented the Hong Kong workflow for manually confirming arrival at a stop.",
    "sections": [
      [
        "Use the language selected in the app",
        "The SDK reads the app locale at startup and listens for language changes during the session. I guarded against duplicate registration and propagated zh-HK or en-US to maps, search, guidance, settings and reporting."
      ],
      [
        "Refresh the language on each search request",
        "City lists, address suggestions, keyword search and reverse geocoding share the SDK locale. Reverse geocoding reuses its request object, so I refresh the language parameter before each request to prevent results in the previous language."
      ],
      [
        "Scope resources to the map component",
        "When the app and device locales differ, I copy the current Configuration, set the desired locale and call createConfigurationContext. The component can then resolve its own strings and images without changing the host app’s global configuration."
      ],
      [
        "Fit translated labels to the available space",
        "I selected localized artwork for trip endpoints, highway entrances and exits, and day and night controls. For speed warnings, I measured text with Paint.measureText and scaled the font only when the label would otherwise be clipped."
      ],
      [
        "Separate proximity alerts from arrival",
        "Drivers can see a proximity alert when they enter a geofence and confirm arrival themselves. I passed the host’s arrival policy through the trip presenter and routing request to the navigation adapter, which translated it into an engine option specific to this service."
      ]
    ]
  },
  "bus": {
    "platform": "On-demand Bus  /  Android",
    "title": "Multi-stop routes and pickup maps",
    "summary": "Bus routes can change as bookings come in. I own the driver app’s map integration, stop guidance, road testing and SDK delivery.",
    "sections": [
      [
        "Pass road and vehicle constraints to the router",
        "Stops on adjacent roads can have nearly identical coordinates. I included the road link ID alongside the coordinates and added an interface for the host to supply vehicle length, giving the routing engine more context for road matching and route selection."
      ],
      [
        "Distinguish intermediate stops from the destination",
        "I handled stop updates on the main thread, recalculated the route in the new order and kept the map view stable. Compact guidance shows the next stop, falling back to the destination when no intermediate stops remain. Separate callbacks let the app update stop progress and trip status independently."
      ],
      [
        "Keep the pickup map usable while drivers pan",
        "I filtered rider markers by distance from the pickup stop and grayed out stale locations. Panning suspends automatic zoom so the next position update does not take the driver back to the vehicle."
      ],
      [
        "Check geofence layouts and deliver native libraries",
        "I built a polygon overlay example and worked with the app team to check vehicle markers, bubbles and camera padding in the boundary alert and full map. I also rebuilt the native map and navigation libraries for NDK 26."
      ]
    ]
  },
  "enterprise": {
    "platform": "Enterprise Driver  /  Android",
    "title": "Reliable waypoints and Android compatibility",
    "summary": "I maintained the map SDK integration for the enterprise driver app, fixed missing stops and a device-specific crash, and supported the host app’s Android upgrade.",
    "sections": [
      [
        "Use the routing target for each stop",
        "The waiting and in-trip presenters both read coordinates from a point of interest, which left some stops missing from shared trips. I switched both to the navigation node’s target coordinates so each screen builds waypoints from the same source."
      ],
      [
        "Isolate a crash after route calculation",
        "On an affected Android 7.1 device, the app closed just after a route came back, with no application stack trace. I compared runs with and without the custom Toast and checked system window logs to isolate the failure to the notification."
      ],
      [
        "Handle the error when the window is displayed",
        "Toast window operations run asynchronously. A catch around show() misses errors raised when the Handler processes the message. I handled BadTokenException at dispatch time inside the notification component, avoiding a new framework dependency."
      ],
      [
        "Adapt broadcast registration for Android 14",
        "For the host app’s move to target API 34, I registered in-app search receivers with RECEIVER_NOT_EXPORTED on Android 13 and later, retaining the earlier API on older devices. I also decoupled navigation settings from the Bluetooth client and removed unused transitive dependencies in Gradle."
      ]
    ]
  },
  "hitch": {
    "platform": "DiDi Hitch Driver  /  Android · HarmonyOS · React Native",
    "title": "Route selection and voice guidance for carpool trips",
    "summary": "I implemented route selection and overview controls on HarmonyOS, managed concurrent maps on Android and bridged trip and settings data from React Native.",
    "sections": [
      [
        "Restore taps when routes are redrawn",
        "The map can load before or after route selection begins. I cached the polyline tap listener, attached it to the current route on entry and after redraws, and cleared it when navigation ended. This fixed missed taps when the route picker first opened."
      ],
      [
        "Keep the full trip in view",
        "I suspended automatic recentering in overview mode and fitted the remaining path, next stop and destination into the camera bounds. Touch input resets the route panel timer, and opening settings closes the picker to prevent overlapping panels."
      ],
      [
        "Check the active map before resuming audio",
        "On Android, I paired each MapView with a navigation adapter in a stack. Pages without a driving adapter can also hold a position. Checking the top entry in onResume keeps driving prompts from competing with walking guidance in the foreground."
      ],
      [
        "Adapt controls to the trip stage",
        "I passed driver and service context through TurboModule to initialize native settings. The trip stage determines which overview and recenter controls are available, including the route picker behavior for the last booking in a carpool."
      ]
    ]
  },
  "ground": {
    "platform": "AV Ground Crew  /  React Native · Android",
    "title": "Multi-stop navigation for ground crew drivers",
    "summary": "I integrated place search and driving guidance into the mobile app used by drivers supporting autonomous vehicle operations. I adapted an existing map bridge to the way their tasks sequence stops.",
    "sections": [
      [
        "Report distance to the right stop",
        "A reused trip flow always passed the index for a route without intermediate stops. I initialized the index from the supplied waypoint list so the distance callback reports the next stop and falls back to the destination only when the list is empty."
      ],
      [
        "Separate startup errors from rerouting errors",
        "I cleared the initial routing flag after the first calculation. If it failed, the Android bridge returned the navigation code and engine error to the corresponding map instance. Later rerouting failures stayed in the in-trip event flow."
      ],
      [
        "Deliver final arrival independently",
        "I dispatched waypoint data and final arrival through separate React Native events. The final arrival callback no longer depends on optional waypoint fields, so the app can close the task even when that data is absent."
      ],
      [
        "Connect search results and map markers",
        "I investigated search module autolinking and city list loading, then checked how place IDs reached the routing request. On changes to the stop order, I cleared old markers and assigned icons and layer order by point type and sequence."
      ]
    ]
  }
};
