/**
 * 操作系统网络修改记录 —— /docs/os-network 文档与首页「操作系统网络」磁贴的数据来源。
 *
 * 记录网络部对 SylixOS 内核网络子系统所做的每一项修改，便于其他部门：
 *  - 查询某个内核版本包含 / 缺少哪些网络修改
 *  - 了解使用某个产品（如 ring-suit、FRRouting）需要先合入哪些补丁
 *
 * 新增一条修改：在 osChanges 数组顶部追加（按日期倒序）。
 */

export type OsModule = 'stack' | 'bridge' | 'netdev' | 'timestamp' | 'compat' | 'socket';
export type OsChangeType = 'feature' | 'optimize' | 'fix';
/** merged：已合入 SylixOS 主线；patch：以补丁包形式提供；reviewing：主线合入评审中；developing：开发分支上，尚未提交合入 */
export type OsChangeStatus = 'merged' | 'patch' | 'reviewing' | 'developing';

export interface OsChange {
  id: string;
  /** 'YYYY-MM-DD' */
  date: string;
  module: OsModule;
  type: OsChangeType;
  title: string;
  /** 修改点说明 */
  items?: string[];
  /** 适用的 SylixOS 内核版本 */
  kernel: string;
  status: OsChangeStatus;
  /** 提交 / 补丁编号 */
  commit?: string;
  /** 开发分支（libsylixos 仓库） */
  branch?: string;
  /** 详细说明文档 */
  href?: string;
  /** 依赖此修改的产品 */
  products?: { label: string; href: string }[];
}

export const osModules: Record<OsModule, { label: string; desc: string }> = {
  stack: { label: 'TCP/IP 协议栈', desc: '协议栈参数、收发路径与性能优化' },
  bridge: { label: '桥接与报文 Hook', desc: '二层桥接、端口控制、协议报文挂钩' },
  netdev: { label: '网络设备框架', desc: '网卡注册、多队列、中断与 offload 接口' },
  timestamp: { label: '时间戳与 PTP', desc: '硬件时间戳、PTP 时钟接口' },
  compat: { label: '驱动兼容层', desc: 'netcompat / linuxcompat 与 PHY 驱动' },
  socket: { label: 'Socket 与接口', desc: 'ioctl、netlink 等用户态接口' },
};

export const osChangeTypes: Record<OsChangeType, string> = {
  feature: '新增',
  optimize: '优化',
  fix: '修复',
};

export const osChangeStatus: Record<OsChangeStatus, { label: string; desc: string; pill: string }> = {
  merged: { label: '已合入主线', desc: '使用对应版本及以上的 SylixOS 即可', pill: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25' },
  patch: { label: '补丁提供', desc: '需要按说明合入补丁并重新编译内核', pill: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/25' },
  reviewing: { label: '合入评审中', desc: '已提交主线合入，评审通过后随新版本发布', pill: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-sky-500/25' },
  developing: { label: '分支开发中', desc: '代码在开发分支上，测试验证后合入主线', pill: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 ring-violet-500/25' },
};

export const osChanges: OsChange[] = [
  // ── 以下两条整理自 libsylixos（ECS）仓库开发分支，2026-12 ──
  {
    id: 'lwip-tcp-retransmit',
    date: '2026-12-18',
    module: 'stack',
    type: 'fix',
    title: 'lwIP TCP 重传机制修复：毫秒级 RTO、SACK 快速重传与 SACK 记分板',
    items: [
      'RTT 改为毫秒级测量（原按 500 ms 计时，局域网 RTO 固定从 1.5 秒起步），按 RFC 6298 计算 RTO，新增 `LW_CFG_LWIP_TCP_RTO_MIN` / `LW_CFG_LWIP_TCP_RTO_MAX` 配置',
      '修复对端持续读数据时重复 ACK 计数达不到 3、快速重传从不触发的问题（按 RFC 6675 判定 SACK 重复 ACK）',
      '用 SACK 记分板替换原有的 SACK 分段释放逻辑，修复序号截断、区间边界错误与对端反悔时连接卡死',
      '修正零窗口探测、超时恢复、FIN 与 Nagle 在丢包恢复期间的若干问题',
    ],
    kernel: 'ECS 3.9.2',
    status: 'developing',
    branch: 'fix/lwip-tcp-retransmit',
    href: '/docs/os-network/tcp-retransmit',
  },
  {
    id: 'sync-timestamp-345',
    date: '2026-12-18',
    module: 'timestamp',
    type: 'fix',
    title: '时间同步：clock_gettime 耗时过长与发送时间戳若干问题修复',
    items: [
      '时间规整由逐秒循环改为一次除法取模，修复大时间偏移下 `clock_gettime` 耗时可能超过 100 ms',
      '网卡发送失败时上报发送时间戳丢弃事件，应用不再空等时间戳',
      '修复 AF_PACKET 发送失败路径与 PACKET_MMAP 接收环帧指针推进时机',
      '发送时间戳邮箱改为首次开启时间戳时按需创建',
    ],
    kernel: 'ECS 3.9.2',
    status: 'developing',
    branch: '345-sync-timestamp-reserch',
    href: '/docs/os-network/timestamp-sync',
    products: [{ label: 'linuxptp', href: '/docs/tools/linuxptp' }],
  },

  // ⚠️ 以下为占位数据：主题取自现有文档（ring-suit / FRRouting 内核补丁、时间戳内核、netcompat），
  //    具体日期、版本、提交号为示例，请部门确认后替换。
  {
    id: 'netcompat-1.0.5',
    date: '2026-03-23',
    module: 'compat',
    type: 'feature',
    title: 'netcompat 子系统更新至 1.0.5',
    items: ['新增 Mars PHY 驱动', 'DW GMAC 3.0.19 起依赖此版本'],
    kernel: '3.6.5 LTS',
    status: 'merged',
    commit: 'c1692381',
    products: [{ label: 'DW GMAC', href: '/docs/nic-driver/dw' }],
  },
  {
    id: 'bridge-ring-hook',
    date: '2026-02-10',
    module: 'bridge',
    type: 'feature',
    title: '环网冗余所需的 bridge 与报文 hook 支持',
    items: ['补齐 bridge 端口控制接口（阻塞 / 转发状态切换）', '新增二层协议报文 hook，供 RSTP / ERPS / MRP 收发控制报文', '拓扑变化时支持 FDB 快速刷新'],
    kernel: '3.6.5 LTS / ECS',
    status: 'patch',
    commit: 'ring-suit-kernel.patch',
    products: [{ label: 'ring-suit', href: '/docs/network-products/ring-suit' }],
  },
  {
    id: 'frr-route-opt',
    date: '2026-01-15',
    module: 'stack',
    type: 'optimize',
    title: '动态路由场景的内核路由表优化',
    items: ['路由表批量更新性能优化', '完善路由变更通知，供 zebra 同步内核路由'],
    kernel: '3.6.5 LTS',
    status: 'reviewing',
    commit: 'frr-kernel-opt.patch',
    products: [{ label: 'FRRouting', href: '/docs/network-products/frr' }],
  },
  {
    id: 'netcompat-phy',
    date: '2025-12-27',
    module: 'compat',
    type: 'feature',
    title: 'netcompat 新增 YT8522 与 MAE PHY 驱动',
    kernel: '3.6.5 LTS',
    status: 'merged',
    commit: '9ee52845',
    products: [{ label: 'DW GMAC', href: '/docs/nic-driver/dw' }],
  },
  {
    id: 'ptp-timestamp-kernel',
    date: '2025-11-27',
    module: 'timestamp',
    type: 'feature',
    title: '时间戳定制内核：硬件时间戳与 PTP 时钟接口',
    items: ['网络设备框架增加硬件收发时间戳上报路径', '提供 PTP 硬件时钟（PHC）访问接口'],
    kernel: '3.6.5 LTS（时间戳定制版）',
    status: 'patch',
    products: [
      { label: 'DW GMAC timestamp 版', href: '/docs/nic-driver/dw/changelog' },
      { label: 'linuxptp', href: '/docs/tools/linuxptp' },
    ],
  },
  {
    id: 'netdev-ethtool',
    date: '2025-10-20',
    module: 'socket',
    type: 'feature',
    title: 'SIOCETHTOOL 接口支持',
    items: ['新增 ethtool ioctl 通路，驱动通过 ethtool_ops 接入'],
    kernel: '3.6.5 LTS',
    status: 'merged',
    products: [{ label: 'ifethtool', href: '/docs/tools/ifethtool' }],
  },
  {
    id: 'rx-pbuf-fix',
    date: '2025-09-02',
    module: 'netdev',
    type: 'fix',
    title: '修复 pbuf 链在网卡 down/up 过程中的释放问题',
    kernel: '3.6.4',
    status: 'merged',
  },
];

export const osStats = {
  total: osChanges.length,
  merged: osChanges.filter((c) => c.status === 'merged').length,
  patch: osChanges.filter((c) => c.status === 'patch').length,
  reviewing: osChanges.filter((c) => c.status === 'reviewing').length,
  developing: osChanges.filter((c) => c.status === 'developing').length,
  modules: new Set(osChanges.map((c) => c.module)).size,
};
