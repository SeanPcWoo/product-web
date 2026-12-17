import type { LineId } from './changelog';

/**
 * 研发路线图 —— /roadmap 页面与首页「研发进行时」的唯一数据来源。
 *
 * 维护方式：
 *  - 新增一项工作：在 roadmapItems 中追加一条
 *  - 更新进度：修改 progress / milestones[].done
 *  - 完成交付：status 改为 'done'，并在 lib/data/changelog.ts 追加发布记录
 *  - 每次更新后修改 roadmapMeta.updated
 *
 * 时间统一使用 'YYYY-MM'（月份粒度）。start 为开始月份，end 为计划完成月份（含当月）。
 */

export type RoadmapStatus = 'in-progress' | 'planned' | 'exploring' | 'done';

export interface Milestone {
  /** 'YYYY-MM' */
  date: string;
  label: string;
  done?: boolean;
}

export interface RoadmapItem {
  id: string;
  title: string;
  line: LineId;
  status: RoadmapStatus;
  /** 做什么 */
  summary: string;
  /** 交付后对其他部门的价值 */
  value?: string;
  start: string;
  end: string;
  /** 0–100，仅「进行中」需要 */
  progress?: number;
  milestones?: Milestone[];
  /** 相关文档 */
  href?: string;
}

export const roadmapMeta = {
  /** 路线图最后更新日期 */
  updated: '2026-12-16',
  note: '排期为计划时间，会随项目优先级与需求变化调整，以最新版本为准。',
};

export const statusMeta: Record<RoadmapStatus, { label: string; desc: string }> = {
  'in-progress': { label: '进行中', desc: '已立项，正在研发 / 测试' },
  planned: { label: '规划中', desc: '已确定方向，排期待启动' },
  exploring: { label: '预研探索', desc: '技术调研与可行性评估' },
  done: { label: '已交付', desc: '已发布，可通过 Armory 获取' },
};

// ⚠️ 以下条目根据现有文档中的线索整理（Beta 版本、文档中的「后续规划」等），
//    排期日期为占位值，请部门确认后替换。
export const roadmapItems: RoadmapItem[] = [
  // ── 进行中 ──
  {
    id: 'phytium-ga',
    title: '飞腾 FTD3000 网卡驱动正式版',
    line: 'nic-driver',
    status: 'in-progress',
    summary: 'v1.0.0-beta 已发布，正在进行长稳压测与多板卡验证，完成后发布正式版。',
    value: '飞腾平台项目可直接使用稳定版网卡驱动。',
    start: '2026-05',
    end: '2027-02',
    progress: 70,
    milestones: [
      { date: '2026-06', label: 'v1.0.0-beta 发布', done: true },
      { date: '2026-12', label: '长稳压测与多板卡验证' },
      { date: '2027-02', label: 'v1.0.0 正式版' },
    ],
    href: '/docs/nic-driver/phytium',
  },
  {
    id: 'dw-lowpower',
    title: 'DW GMAC 低功耗模式',
    line: 'nic-driver',
    status: 'in-progress',
    summary: '3.0.21-beta 已支持低功耗模式，正在各 SoC 平台上验证功耗与唤醒时延。',
    value: '电池供电、低功耗类设备可降低网卡空闲功耗。',
    start: '2026-03',
    end: '2027-01',
    progress: 80,
    milestones: [
      { date: '2026-04', label: '3.0.21-beta 发布', done: true },
      { date: '2026-12', label: '主流 SoC 平台功耗验证' },
      { date: '2027-01', label: '合入稳定版' },
    ],
    href: '/docs/nic-driver/dw/changelog',
  },
  {
    id: 'txgbe-stable',
    title: '网讯 txgbe 万兆驱动新版本',
    line: 'nic-driver',
    status: 'in-progress',
    summary: '3.6.9-beta 已在 Armory 发布，验证通过后转为稳定版。',
    value: '万兆网口项目获得最新驱动修复与特性。',
    start: '2026-09',
    end: '2027-01',
    progress: 55,
    milestones: [
      { date: '2026-10', label: '3.6.9-beta 发布', done: true },
      { date: '2027-01', label: '稳定版发布' },
    ],
    href: '/docs/nic-driver/wangxun/txgbe',
  },

  // ── 规划中 ──
  {
    id: 'os-ring-patch-mainline',
    title: '环网内核补丁合入 SylixOS 主线',
    line: 'os-network',
    status: 'planned',
    summary: '将 ring-suit 依赖的 bridge 端口控制与报文 hook 修改提交主线合入，免去单独打补丁。',
    value: '使用 ring-suit 不再需要单独合入内核补丁、重新编译内核。',
    start: '2027-01',
    end: '2027-04',
    href: '/docs/os-network/patches',
  },
  {
    id: 'frr-northbound',
    title: 'FRRouting 北向管理接口',
    line: 'network-products',
    status: 'planned',
    summary: '基于 SDK 随带的 YANG 数据模型，提供北向配置与管理接口。',
    value: '上层网管系统可统一配置和监控路由设备。',
    start: '2027-01',
    end: '2027-06',
    milestones: [
      { date: '2027-03', label: '接口方案评审' },
      { date: '2027-06', label: '首个版本发布' },
    ],
    href: '/docs/network-products/frr',
  },
  {
    id: 'proto-netmgmt',
    title: '网络管理协议模块',
    line: 'protocols',
    status: 'planned',
    summary: '为 SylixOS 设备提供标准网络管理协议能力，便于纳入现有网管体系。',
    value: '设备可被统一纳管、监控与配置。',
    start: '2027-03',
    end: '2027-09',
    href: '/docs/protocols',
  },
  {
    id: 'proto-redundancy',
    title: '链路冗余协议模块',
    line: 'protocols',
    status: 'planned',
    summary: '在 ring-suit 环网冗余之外，扩展更多链路冗余协议支持。',
    value: '高可靠场景可选择更丰富的冗余方案。',
    start: '2027-04',
    end: '2027-10',
    href: '/docs/protocols',
  },

  // ── 预研探索 ──
  {
    id: 'proto-automotive',
    title: '车载以太网协议',
    line: 'protocols',
    status: 'exploring',
    summary: '调研车载以太网相关协议在 SylixOS 上的落地方案。',
    start: '2027-05',
    end: '2027-12',
    href: '/docs/protocols',
  },
  {
    id: 'proto-security',
    title: '安全通信协议',
    line: 'protocols',
    status: 'exploring',
    summary: '评估安全通信协议在嵌入式资源约束下的实现与性能。',
    start: '2027-06',
    end: '2027-12',
    href: '/docs/protocols',
  },
  {
    id: 'market-product',
    title: '面向市场的独立网络产品',
    line: 'network-products',
    status: 'exploring',
    summary: '在环网冗余、动态路由的基础上，规划可独立交付给外部客户的网络产品。',
    start: '2027-01',
    end: '2027-12',
    href: '/docs/network-products',
  },
];

/* ───────── 工具函数 ───────── */

/** 'YYYY-MM' → 自 0 年起的月序号 */
export function monthIndex(ym: string) {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
}

export function formatMonth(ym: string) {
  const [y, m] = ym.split('-');
  return `${y}.${m}`;
}

/** 下一个未完成的里程碑 */
export function nextMilestone(item: RoadmapItem) {
  return item.milestones?.find((m) => !m.done);
}

export const roadmapStats = {
  inProgress: roadmapItems.filter((i) => i.status === 'in-progress').length,
  planned: roadmapItems.filter((i) => i.status === 'planned').length,
  exploring: roadmapItems.filter((i) => i.status === 'exploring').length,
  done: roadmapItems.filter((i) => i.status === 'done').length,
};
