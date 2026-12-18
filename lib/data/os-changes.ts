/**
 * 操作系统网络更新记录 —— /docs/os-network 文档与首页「操作系统网络」磁贴的数据来源。
 *
 * 记录网络部对 SylixOS 内核网络子系统所做的每一项更新，便于其他部门：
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
  /** 标题：一句话说明解决了什么问题 / 带来什么效果 */
  title: string;
  /** 更新点：面向使用者，写解决的问题或直观效果，不写实现细节（实现细节写在 href 详情页） */
  items?: string[];
  /** 适用的 SylixOS 内核版本 */
  kernel: string;
  status: OsChangeStatus;
  /** 提交 / 补丁编号（已合入的填写合并提交，开发中的填写分支最新提交） */
  commit?: string;
  /** 来源分支（libsylixos 仓库） */
  branch?: string;
  /** 合并请求编号，如 '!607' */
  mr?: string;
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
  merged: { label: '已合入主线', desc: '使用包含该修改的 SylixOS 版本即可（见适用内核）', pill: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-emerald-500/25' },
  patch: { label: '补丁提供', desc: '需要按说明合入补丁并重新编译内核', pill: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-amber-500/25' },
  reviewing: { label: '合入评审中', desc: '已提交主线合入，评审通过后随新版本发布', pill: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-sky-500/25' },
  developing: { label: '分支开发中', desc: '代码在开发分支上，测试验证后合入主线', pill: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 ring-violet-500/25' },
};

export const osChanges: OsChange[] = [
  // 按日期倒序；整理自 libsylixos（ECS）仓库
  {
    id: 'lwip-tcp-retransmit',
    date: '2026-12-18',
    module: 'stack',
    type: 'fix',
    title: 'TCP 重传机制修复：丢包恢复更及时，连接更稳定',
    items: [
      '局域网丢包后不再固定等待 1.5 秒才重传，重传时间随实际网络时延自动调整',
      '开启 SACK 时，丢包能通过快速重传及时恢复，不必等到超时',
      '修复丢包恢复过程中数据可能丢失、连接卡死的问题',
      '修复接收方窗口为零时连接被误断开、关闭连接时数据被截断等问题',
    ],
    kernel: 'ECS 3.9.2（master，2026-12-18 起）',
    status: 'merged',
    branch: 'fix/lwip-tcp-retransmit',
    mr: '!607',
    commit: '9fb033ab',
    href: '/docs/os-network/tcp-retransmit',
  },
  {
    id: 'sync-timestamp-345',
    date: '2026-12-18',
    module: 'timestamp',
    type: 'fix',
    title: '时间同步与时间戳修复：取时间不再卡顿，时间戳更可靠',
    items: [
      '系统时间被大幅调整后，clock_gettime 不再出现 100 ms 以上的耗时',
      '报文发送失败时，应用能及时收到时间戳丢失通知，不再一直等待',
      '使用 PACKET_MMAP 收包时，丢包场景下的读取位置不再错乱',
      '未开启时间戳功能的连接不再额外占用系统资源',
    ],
    kernel: 'ECS 3.9.2（master，2026-12-18 起）',
    status: 'merged',
    branch: '345-sync-timestamp-reserch',
    mr: '!606',
    commit: '5837cfd2',
    href: '/docs/os-network/timestamp-sync',
    products: [{ label: 'linuxptp', href: '/docs/tools/linuxptp' }],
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
