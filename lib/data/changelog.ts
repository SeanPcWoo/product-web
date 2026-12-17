/**
 * 全局更新日志 —— 首页「最新动态」与 /changelog 页面的唯一来源。
 * 数据迁移自原站 docs/changelog.md。新增发布时只需在数组顶部追加一条。
 */

export type ReleaseType = 'major' | 'minor' | 'patch';
export type LineId = 'nic-driver' | 'os-network' | 'network-products' | 'protocols' | 'tools' | 'dev-tools';

export interface Release {
  line: LineId;
  product: string;
  pkg: string;
  version: string;
  type: ReleaseType;
  /** 显示用标签：重构 / 功能 / 发布 / 修复 */
  label: string;
  date: string;
  href: string;
  items: string[];
}

export const releaseTypeMeta: Record<ReleaseType, { label: string; dot: string; pill: string }> = {
  major: { label: '重构', dot: 'bg-rose-500', pill: 'bg-rose-500/10 text-rose-500 ring-rose-500/20' },
  minor: { label: '功能 / 发布', dot: 'bg-emerald-500', pill: 'bg-emerald-500/10 text-emerald-500 ring-emerald-500/20' },
  patch: { label: '修复', dot: 'bg-sky-500', pill: 'bg-sky-500/10 text-sky-500 ring-sky-500/20' },
};

export const releases: Release[] = [
  { line: 'tools', product: '网络工具', pkg: 'netfirewall', version: '1.1.0', type: 'minor', label: '功能', date: '2026-05-22', href: '/docs/tools/netfirewall', items: ['新增 `netfw_md` 流量控制工具说明', '新增 `flowctl.json` JSON 配置说明', '支持基于令牌桶的包速率和带宽限速', '支持 MAC、IPv4、端口等多维度匹配'] },
  { line: 'tools', product: '网络工具', pkg: 'ifethtool', version: '1.0.1', type: 'minor', label: '功能', date: '2026-04-17', href: '/docs/tools/ifethtool', items: ['新增 `-m/-M`，支持查询和设置 MAC 地址', '新增 `-t/-T`、`-p/-P`、`-u/-U`', '支持命令总数由 17 个扩展到 25 个'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'ngbe · WX1860', version: 'HEAD', type: 'minor', label: '功能', date: '2026-03-06', href: '/docs/nic-driver/wangxun/ngbe', items: ['新增单播 / 组播地址过滤功能', '新增 Shell 命令支持读写 PHY 寄存器', '修复 pbuf 链接收时无法释放的问题', '修复不支持软件 VLAN 的问题'] },
  { line: 'tools', product: '网络工具', pkg: 'xgro', version: '2.0.0', type: 'major', label: '重构', date: '2026-01-19', href: '/docs/tools/xgro', items: ['重构为 2.0.0，新增 Cache 对齐优化', '改进 Jenkins 类哈希算法，减少流表碰撞', '无锁快慢路径优化，降低自旋锁竞争'] },
  { line: 'tools', product: '网络工具', pkg: 'pppd', version: '1.1.0', type: 'minor', label: '发布', date: '2025-12-11', href: '/docs/tools/pppd', items: ['初始版本发布，支持 PPPoS 串口连接', '支持 PAP/CHAP 认证、自动重连'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'ngbe · WX1860', version: '1.2.6.5', type: 'patch', label: '修复', date: '2025-11-21', href: '/docs/nic-driver/wangxun/ngbe', items: ['修复 pbuf 链在 ifup/ifdown 时无法释放的问题'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'txgbe · WX1820', version: '1.3.6.9', type: 'patch', label: '修复', date: '2025-11-06', href: '/docs/nic-driver/wangxun/txgbe', items: ['修复 SR-IOV 场景 VF 混杂模式下跨 VLAN 收包问题', '修复 ethtool -K rx-all on 错误开启混杂模式', '修复 QinQ 双层 VLAN 报文导致 TX 挂起'] },
  { line: 'tools', product: '网络工具', pkg: 'netfirewall', version: '1.0.0', type: 'minor', label: '发布', date: '2025-10-28', href: '/docs/tools/netfirewall', items: ['初始版本发布，提供 SylixOS 网络防火墙框架', '新增 `/dev/netfw` 控制接口与驱动控制扩展', '新增 `CLASSIFY_NONE_LEVEL` 分类级别'] },
  { line: 'tools', product: '网络工具', pkg: 'ifethtool', version: '1.0.0', type: 'minor', label: '发布', date: '2025-10-27', href: '/docs/tools/ifethtool', items: ['初始版本发布，支持 17 个 ethtool 兼容命令', '支持 DW 网卡（v3.0.20+）'] },
  { line: 'tools', product: '网络工具', pkg: 'vndbind', version: '1.0.0', type: 'minor', label: '发布', date: '2025-10-27', href: '/docs/tools/vndbind', items: ['初始版本发布，支持虚拟网卡绑定与管理'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'yt6801 · 裕太微', version: '1.0.2', type: 'minor', label: '功能', date: '2025-10-01', href: '/docs/nic-driver/yt6801', items: ['支持裕太微 YT6801 PCIe 网卡'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'igb · Intel', version: '5.18.7', type: 'patch', label: '修复', date: '2025-09-10', href: '/docs/nic-driver/intel/igb', items: ['优化 i210 中断合并参数默认值', '修复 i350 多口场景偶发枚举顺序错乱'] },
  { line: 'nic-driver', product: '网卡驱动库', pkg: 'DW GMAC', version: '3.0.19', type: 'minor', label: '功能', date: '2025-06-20', href: '/docs/nic-driver/dw', items: ['RK3568 新增 TSO 硬件卸载', 'RK3588 优化多核 RSS 分流', '芯驰 D9 完善 ASIL-B 初始化流程', 'LS2K1000 修复低温下链路不稳问题'] },
];

export const releaseStats = {
  total: releases.length,
  features: releases.filter((r) => r.type !== 'patch').length,
  fixes: releases.filter((r) => r.type === 'patch').length,
  latest: releases[0]?.date ?? '-',
  first: releases[releases.length - 1]?.date ?? '-',
};
