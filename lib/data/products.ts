import versions from './versions';

/**
 * 产品线数据 —— 首页「产品矩阵」、/products 页面的唯一来源。
 * 组件版本统一从 versions.json 读取（Jenkins 发布流程会自动更新该文件）。
 */

type VersionKey = keyof typeof versions;

export interface Component {
  name: string;
  desc: string;
  /** versions.json 中的 key */
  versionKey?: VersionKey;
  href: string;
  tags?: string[];
  /** 无版本号的组件（如内核补丁）显示的说明，如「内核补丁 · 3.6.5 LTS」 */
  meta?: string;
}

export interface ProductLine {
  id: 'nic-driver' | 'os-network' | 'network-products' | 'protocols' | 'tools' | 'dev-tools';
  title: string;
  en: string;
  tagline: string;
  desc: string;
  href: string;
  highlights: string[];
  components: Component[];
}

export const productLines: ProductLine[] = [
  {
    id: 'nic-driver',
    title: '网卡驱动库',
    en: 'NIC Drivers',
    tagline: '一个静态库，处处适用',
    desc: '为 SylixOS 提供统一的网卡驱动库，覆盖 DW GMAC、Intel、网讯、沐创、裕太微、飞腾等主流厂商，通过 Armory 发布。',
    href: '/docs/nic-driver',
    highlights: ['零拷贝 DMA 收发', '中断 / 轮询双模式', 'ifethtool 定制化配置', '同架构跨 SoC 与板卡复用'],
    components: [
      { name: 'DesignWare GMAC', desc: 'SoC 集成以太网控制器，覆盖 5 种 CPU 架构', versionKey: 'nic-driver/dw', href: '/docs/nic-driver/dw', tags: ['SoC', 'TSO', 'RSS'] },
      { name: 'igb', desc: 'Intel i210 / i211 / i350 千兆网卡', versionKey: 'nic-driver/igb', href: '/docs/nic-driver/intel/igb', tags: ['PTP', 'SR-IOV'] },
      { name: 'igc', desc: 'Intel I225 / I226 2.5G 网卡', versionKey: 'nic-driver/igc', href: '/docs/nic-driver/intel/igc', tags: ['TSN'] },
      { name: 'i40e', desc: 'Intel X710 / XL710 40G 网卡', versionKey: 'nic-driver/i40e', href: '/docs/nic-driver/intel/i40e', tags: ['40G', 'RSS'] },
      { name: 'ngbe', desc: '网讯 WX1860 千兆网卡，最多四口', versionKey: 'nic-driver/ngbe', href: '/docs/nic-driver/wangxun/ngbe', tags: ['国产'] },
      { name: 'txgbe', desc: '网讯 WX1820 万兆网卡', versionKey: 'nic-driver/txgbe', href: '/docs/nic-driver/wangxun/txgbe', tags: ['国产', '10G'] },
      { name: 'rnp / rnp500', desc: '沐创 N400 / N500 千兆网卡', versionKey: 'nic-driver/rnp', href: '/docs/nic-driver/mucse/rnp', tags: ['国产'] },
      { name: 'yt6801', desc: '裕太微 YT6801 PCIe 网卡', versionKey: 'nic-driver/yt6801', href: '/docs/nic-driver/yt6801', tags: ['国产'] },
      { name: 'phytnic', desc: '飞腾 FTD3000 平台网卡', versionKey: 'nic-driver/phytium', href: '/docs/nic-driver/phytium', tags: ['国产', 'Beta'] },
    ],
  },
  {
    id: 'os-network',
    title: '操作系统网络',
    en: 'OS Networking',
    tagline: '深入内核，补齐网络基础能力',
    desc: '记录我们对 SylixOS 内核网络子系统的更新：协议栈优化、桥接与报文 hook、硬件时间戳、驱动兼容层等，以及每项更新适用的内核版本与合入状态。',
    href: '/docs/os-network',
    highlights: ['内核网络更新统一记录', '按模块 / 内核版本追溯', '标明已合入主线或补丁提供', '列出依赖该更新的产品'],
    components: [
      { name: 'TCP 重传机制修复', desc: '毫秒级 RTO、SACK 快速重传与 SACK 记分板', href: '/docs/os-network/tcp-retransmit', tags: ['lwIP', 'TCP', 'SACK'], meta: '已合入主线 · ECS 3.9.2' },
      { name: '时间同步与时间戳修复', desc: 'clock_gettime 大偏移耗时与发送时间戳问题修复', href: '/docs/os-network/timestamp-sync', tags: ['PTP', '时间戳'], meta: '已合入主线 · ECS 3.9.2' },
      { name: '环网内核补丁', desc: 'bridge、端口控制与报文 hook，ring-suit 依赖', href: '/docs/os-network/patches', tags: ['bridge', 'ring-suit'], meta: '内核补丁 · 3.6.5 LTS / ECS' },
      { name: '路由优化补丁', desc: 'FRRouting SDK 附带的内核优化补丁', href: '/docs/os-network/patches', tags: ['FRRouting'], meta: '随 FRRouting SDK 提供' },
    ],
  },
  {
    id: 'network-products',
    title: '网络产品',
    en: 'Network Products',
    tagline: '面向工业现场的独立产品',
    desc: '面向工业现场与行业场景提供独立网络产品与解决方案，覆盖环网冗余、动态路由、链路可靠性和网络收敛测试。',
    href: '/docs/network-products',
    highlights: ['RSTP / ERPS / MRP 环网冗余', 'OSPF / BFD 动态路由', '故障倒换与收敛测试', 'Armory 按需部署'],
    components: [
      { name: 'ring-suit', desc: '工业以太网环网冗余套件：RSTP、ERPS、MRP/MRC', versionKey: 'network-products/ring-suit', href: '/docs/network-products/ring-suit', tags: ['RSTP', 'ERPS', 'MRP'] },
      { name: 'FRRouting', desc: '基于 FRR 10.2 的动态路由 SDK，支持 vtysh', versionKey: 'network-products/frr', href: '/docs/network-products/frr', tags: ['OSPF', 'BFD'] },
    ],
  },
  {
    id: 'protocols',
    title: '网络协议',
    en: 'Protocols',
    tagline: '可复用的协议模块',
    desc: '面向 SylixOS 网络业务场景提供协议模块与适配能力，覆盖工业以太网、物联网、时间同步与行业协议扩展。',
    href: '/docs/protocols',
    highlights: ['EtherCAT 主站', 'MQTT 3.1.1 / 5.0', '面向实时与工业网络', '与驱动、工具联动'],
    components: [
      { name: 'IgH EtherCAT', desc: 'EtherCAT 主站协议栈，支持 CoE / EoE', versionKey: 'protocols/igh', href: '/docs/protocols/igh', tags: ['工业以太网', '实时控制'] },
      { name: 'MQTT', desc: '基于 Eclipse Paho C 的 MQTT 客户端', versionKey: 'protocols/mqtt', href: '/docs/protocols/mqtt', tags: ['物联网', 'QoS'] },
    ],
  },
  {
    id: 'tools',
    title: '网络工具',
    en: 'Network Tools',
    tagline: 'Linux 习惯，SylixOS 原生',
    desc: '为 SylixOS 网络子系统提供配置、诊断与调试工具，兼容 Linux 主流工具使用习惯，迁移成本低。',
    href: '/docs/tools',
    highlights: ['ethtool 兼容命令', '软件 GRO 接收卸载', '防火墙与流控', 'PTP 时间同步'],
    components: [
      { name: 'ifethtool', desc: '网卡配置与查询，兼容 ethtool，25 个命令', versionKey: 'tools/ifethtool', href: '/docs/tools/ifethtool', tags: ['ethtool'] },
      { name: 'xgro', desc: '软件 GRO 内核模块，聚合小包降低 CPU 开销', versionKey: 'tools/xgro', href: '/docs/tools/xgro', tags: ['GRO', '性能'] },
      { name: 'netfirewall', desc: '网络防火墙与令牌桶限速', versionKey: 'tools/netfirewall', href: '/docs/tools/netfirewall', tags: ['安全', '流控'] },
      { name: 'vndbind', desc: '虚拟网卡绑定与管理', versionKey: 'tools/vndbind', href: '/docs/tools/vndbind', tags: ['虚拟网卡'] },
      { name: 'linuxptp', desc: 'PTP 精确时间同步套件', versionKey: 'tools/linuxptp', href: '/docs/tools/linuxptp', tags: ['PTP'] },
      { name: 'pppd', desc: 'PPPoS 串口拨号，支持 PAP / CHAP', versionKey: 'tools/pppd', href: '/docs/tools/pppd', tags: ['PPP'] },
    ],
  },
  {
    id: 'dev-tools',
    title: '开发工具',
    en: 'Dev Tools',
    tagline: '从初始化到部署，一条命令',
    desc: 'sydev 等 SylixOS 开发命令行工具，覆盖工程初始化、编译构建、设备管理与部署上传，支持 CI/CD 集成。',
    href: '/docs/dev-tools',
    highlights: ['工作空间一键初始化', '编译 / 重编译 / 清理', 'FTP 上传部署', '非交互模式接入 CI/CD'],
    components: [
      { name: 'sydev', desc: 'SylixOS 开发命令行工具（Node.js）', versionKey: 'dev-tools/sydev', href: '/docs/dev-tools/sydev', tags: ['CLI', 'CI/CD'] },
    ],
  },
];

export function getVersion(key?: VersionKey) {
  if (!key) return undefined;
  return versions[key];
}

export const productStats = {
  lines: productLines.length,
  components: productLines.reduce((n, p) => n + p.components.length, 0),
};
