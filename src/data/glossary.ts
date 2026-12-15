// 站点名词解释器词条表
// term: 主词条(精确匹配);aliases: 其他常见写法;zh/en: 悬停解释(按页面语言选择)
export interface GlossaryTerm {
  term: string;
  aliases?: string[];
  zh: string;
  en: string;
  // 可选:悬浮解释里"延伸阅读"的跳转链接(建议维基百科等稳定页面)
  refUrl?: string;
}

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "ISCS",
    aliases: ["综合监控系统"],
    zh: "综合监控系统(Integrated Supervision and Control System):把火灾报警、设备监控、电力监控等子系统集中到一个平台统一监视与控制的线路级系统,城市轨道交通的'总控'。",
    en: "Integrated Supervision and Control System: a line-level platform that centralizes monitoring and control of subsystems such as fire alarm, building automation and power supervision — the 'master control' of a metro line.",
  },
  {
    term: "SCADA",
    zh: "数据采集与监视控制系统(Supervisory Control And Data Acquisition):远程采集现场数据、实时监视并下发控制指令的系统,电力、水务、制造等工业领域通用。",
    en: "Supervisory Control And Data Acquisition: systems that remotely collect field data, visualize it in real time and issue control commands — common in power, water and manufacturing industries.",
    refUrl: "https://en.wikipedia.org/wiki/SCADA",
  },
  {
    term: "PLC",
    zh: "可编程逻辑控制器(Programmable Logic Controller):工业自动化的核心控制器,运行工程师编写的逻辑程序,直接控制传感器、阀门、电机等现场设备。",
    en: "Programmable Logic Controller: the core controller of industrial automation. It runs engineer-written logic programs and directly drives field devices such as sensors, valves and motors.",
    refUrl: "https://en.wikipedia.org/wiki/Programmable_logic_controller",
  },
  {
    term: "FAS",
    zh: "火灾自动报警系统(Fire Alarm System):探测火灾并触发报警与联动控制的子系统,如触发消防广播、防火卷帘降落等。",
    en: "Fire Alarm System: the subsystem that detects fire and triggers alarms plus interlocked actions, e.g. fire broadcasts and fire-shutter drops.",
  },
  {
    term: "烟温感探测器",
    aliases: ["烟感", "温感"],
    zh: "烟温感探测器:火灾自动报警系统里装量最大的现场探测设备,烟感响应烟雾颗粒、温感响应温度上升;装在天棚上,需要定期清洗与换装。",
    en: "Smoke/heat detector: the most numerous field detection device in a fire alarm system — the smoke type reacts to smoke particles, the heat type to temperature rise; ceiling-mounted and periodically cleaned or replaced.",
  },
  {
    term: "P2V",
    aliases: ["Physical-to-Virtual"],
    zh: "P2V(Physical-to-Virtual):把整套运行中的物理系统(操作系统、应用、数据、配置)原样搬进虚拟机,不重装软件;老旧设备虚拟化升级的常用路径。",
    en: "P2V (Physical-to-Virtual): migrates a running physical system (OS, applications, data, configuration) whole into a virtual machine without reinstalling software; a common upgrade path for legacy equipment.",
  },
  {
    term: "水电解制氢",
    aliases: ["水电解", "water-electrolysis"],
    zh: "水电解制氢:用电力把水分解成氢和氧的制氢方式,核心设备是电解槽;整套系统还包括汽水分离、冷却、供水等辅助设备,由工业控制系统控制运行。",
    en: "Water electrolysis hydrogen production: splitting water into hydrogen and oxygen using electricity. The core unit is the electrolyser (stack); the full system adds gas-liquid separation, cooling and water supply, run under industrial control.",
    refUrl: "https://www.pengky.cn/hydrogen_energy/hydrogen_energy.html",
  },
  {
    term: "BAS",
    zh: "环境与设备监控系统(Building Automation System):监控车站/楼宇的通风空调、给排水、照明等机电设备,按模式自动运行。",
    en: "Building Automation System: monitors and automatically operates building services such as ventilation & AC, water supply/drainage and lighting.",
  },
  {
    term: "HMI",
    zh: "人机界面(Human-Machine Interface):操作员监视系统状态、下发操作的图形界面,如触摸屏和上位机画面。",
    en: "Human-Machine Interface: the graphical interface through which operators monitor system status and issue commands, e.g. touch panels and SCADA screens.",
    refUrl: "https://en.wikipedia.org/wiki/Human%E2%80%93machine_interface",
  },
  {
    term: "OPC UA",
    zh: "OPC 统一架构:面向工业互联的数据交换协议,平台无关、内置安全机制,是新一代工控系统集成的常用标准。",
    en: "OPC Unified Architecture: a platform-independent industrial data-exchange protocol with built-in security, a common standard for modern automation integration.",
    refUrl: "https://en.wikipedia.org/wiki/OPC_Unified_Architecture",
  },
  {
    term: "Modbus",
    zh: "经典的工控通信协议,分串口(RTU)与以太网(TCP)两种形态,简单开放,至今广泛用于仪表、PLC 互联。",
    en: "A classic industrial communication protocol in serial (RTU) and Ethernet (TCP) forms — simple, open and still widely used to interconnect instruments and PLCs.",
    refUrl: "https://en.wikipedia.org/wiki/Modbus",
  },
  {
    term: "Profinet",
    zh: "西门子主导的工业以太网实时通信协议,常用于 PLC 与分布式 I/O、驱动设备的高速数据交换。",
    en: "A Siemens-led industrial Ethernet protocol with real-time capability, widely used for high-speed data exchange between PLCs, distributed I/O and drives.",
    refUrl: "https://en.wikipedia.org/wiki/PROFINET",
  },
  {
    term: "MQTT",
    zh: "物联网轻量级发布/订阅消息协议,带宽占用低,适合设备上云与遥测数据传输。",
    en: "A lightweight publish/subscribe messaging protocol for IoT. Low bandwidth footprint, ideal for device telemetry to the cloud.",
    refUrl: "https://en.wikipedia.org/wiki/MQTT",
  },
  {
    term: "Kafka",
    zh: "高吞吐分布式消息队列,常用于大规模数据采集、流式处理与系统间解耦。",
    en: "A high-throughput distributed message queue, commonly used for large-scale data ingestion, stream processing and system decoupling.",
    refUrl: "https://en.wikipedia.org/wiki/Apache_Kafka",
  },
  {
    term: "VRRP",
    zh: "虚拟路由冗余协议:多台网关设备共享同一个虚拟 IP,主设备故障时自动切换,保证网络不中断。",
    en: "Virtual Router Redundancy Protocol: multiple gateway routers share one virtual IP and fail over automatically when the master fails, keeping the network alive.",
    refUrl: "https://en.wikipedia.org/wiki/Virtual_Router_Redundancy_Protocol",
  },
  {
    term: "PID",
    zh: "比例-积分-微分控制:工业闭环控制的基础算法,通过反馈持续修正,把温度、压力、流量等稳定在设定值。",
    en: "Proportional-Integral-Derivative control: the foundational closed-loop algorithm that continuously corrects via feedback to hold temperature, pressure or flow at a setpoint.",
    refUrl: "https://en.wikipedia.org/wiki/PID_controller",
  },
  {
    term: "UE5",
    aliases: ["Unreal Engine", "虚幻引擎"],
    zh: "虚幻引擎 5(Unreal Engine 5):Epic Games 的实时 3D 引擎,以 Nanite 虚拟几何体、Lumen 动态光照著称,广泛用于游戏、影视与工业仿真。",
    en: "Unreal Engine 5: Epic Games' real-time 3D engine, known for Nanite virtualized geometry and Lumen dynamic lighting, widely used in games, film and industrial simulation.",
    refUrl: "https://en.wikipedia.org/wiki/Unreal_Engine_5",
  },
  {
    term: "数字孪生",
    aliases: ["Digital Twin"],
    zh: "数字孪生:物理系统在数字世界中的实时镜像——用传感器数据驱动虚拟模型,反映真实设备的当前状态,可用于监控、仿真与预测。",
    en: "Digital Twin: a real-time virtual mirror of a physical system — sensor data drives the model so it reflects the real equipment's current state, enabling monitoring, simulation and prediction.",
    refUrl: "https://en.wikipedia.org/wiki/Digital_twin",
  },
  {
    term: "罗克韦尔 PLC",
    aliases: ["Rockwell PLC", "Rockwell PLCs", "罗克韦尔"],
    zh: "罗克韦尔自动化(Rockwell Automation)旗下的可编程逻辑控制器产品家族,品牌为 Allen-Bradley。北美市场主流的工业控制器,广泛用于工厂自动化与轨道交通等大型控制系统,支持控制器级冗余——两台控制器一主一备同时运行,主控故障时无扰切换。",
    en: "Programmable logic controllers from Rockwell Automation, sold under the Allen-Bradley brand. A mainstream industrial controller in North America, widely used in large control systems such as factory automation and rail transit; supports controller redundancy — a primary and a backup unit run in parallel and switch over without disturbance if the primary fails.",
    refUrl: "https://www.rockwellautomation.com",
  },
  {
    term: "西门子 PLC",
    aliases: ["Siemens PLC", "Siemens PLCs", "西门子"],
    zh: "西门子(Siemens)SIMATIC 系列可编程逻辑控制器,欧洲与亚洲市场主流的工业控制器,配合 TIA Portal 工程软件完成编程与组态,从小型单机设备到大型生产线都有对应的产品线。",
    en: "The SIMATIC family of programmable logic controllers from Siemens, a mainstream industrial controller in Europe and Asia. Programmed and configured with the TIA Portal engineering software, with product lines ranging from small stand-alone machines to large production lines.",
    refUrl: "https://www.siemens.com",
  },
  {
    term: "施耐德 PLC",
    aliases: ["Schneider PLC", "Schneider PLCs", "施耐德"],
    zh: "施耐德电气(Schneider Electric)旗下的 Modicon 系列可编程逻辑控制器。Modicon 是历史上第一个 PLC 品牌(1968 年推出世界上第一台 PLC),现为施耐德的大型工业控制平台,在能源与基础设施领域应用广泛。",
    en: "The Modicon family of programmable logic controllers from Schneider Electric. Modicon is the original PLC brand (it shipped the world's first PLC in 1968) and is now Schneider's large-scale industrial control platform, widely used in energy and infrastructure.",
    refUrl: "https://www.se.com",
  },
  {
    term: "Comsol",
    aliases: ["COMSOL"],
    zh: "Comsol 多物理场仿真软件:在电脑上为物理现象建立数学模型并求解——流体流动、传热、电磁场、化学反应等可以任意组合耦合。工程师用它预测设备在真实工况下的表现,不必先造出实物。",
    en: "Comsol multiphysics simulation software: build and solve mathematical models of physical phenomena on a computer — fluid flow, heat transfer, electromagnetics, chemical reactions and more, arbitrarily coupled. Engineers use it to predict how a device will behave under real operating conditions without building it first.",
    refUrl: "https://www.comsol.com",
  },
  {
    term: "Wireshark",
    zh: "Wireshark:开源的网络协议分析器,俗称'抓包工具'。它把网线上传输的每个数据包捕获下来并解码成可读内容,工程师用它排查通信故障、分析设备之间的协议交互过程,是网络与工控调试的常备工具。",
    en: "Wireshark: an open-source network protocol analyzer, commonly called a 'packet sniffer'. It captures every packet travelling on a network and decodes it into human-readable form; engineers use it to troubleshoot communication faults and analyze protocol interactions between devices — a staple tool for network and industrial-control debugging.",
    refUrl: "https://www.wireshark.org",
  },
  {
    term: "城市轨道交通",
    aliases: ["Urban Rail Transit", "urban rail transit", "轨交"],
    zh: "城市轨道交通:在城市内部用轨道运送乘客的公共交通系统,包括地铁、轻轨、有轨电车等,与跑长途的干线铁路相对。特点是运量大、班次密、车站多,一条线路通常由车站、隧道/高架和线路级控制中心组成,日常运行高度依赖综合监控等自动化系统。",
    en: "Urban rail transit: public transport systems that move passengers within a city on dedicated tracks — metros (subways), light rail, trams and similar — as opposed to long-distance mainline railways. High capacity, frequent service and closely spaced stations are its hallmarks; a line typically consists of stations, tunnels or viaducts, and a line-level control centre, and its daily operations rely heavily on automation systems such as ISCS.",
    refUrl: "https://en.wikipedia.org/wiki/Urban_rail_transit",
  },
  {
    term: "搪瓷钢板",
    aliases: ["搪瓷钢板墙面"],
    zh: "搪瓷钢板:在钢板表面涂覆搪瓷釉料、经高温烧结而成的复合材料板材,瓷层与钢板牢固结合。常用于地铁站、隧道等公共空间的墙面与柱面装饰,表面致密光滑,易清洁、耐酸碱、不褪色,适合人流密集环境的长期维护。",
    en: "Enamel steel plate: a composite panel made by coating a steel sheet with porcelain enamel and firing it at high temperature, so the enamel layer bonds firmly to the steel. It is widely used to clad walls and columns in subway stations, tunnels and other public spaces — the dense, smooth surface is easy to clean, resistant to acids and alkalis, and long-lasting in high-traffic environments.",
  },
];
