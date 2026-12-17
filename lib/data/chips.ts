/**
 * 芯片 / 平台适配数据 —— 首页「适配矩阵」与统计数字的唯一来源。
 * 数据整理自原站：
 *   - docs/products/nic-driver/dw/platform-support.md（DW GMAC 支持架构与平台）
 *   - docs/products/nic-driver/index.md（各 PCIe 网卡 PlatformCard）
 * 厂商归属仅在确定时填写；不确定的留空，由部门同事补全。
 */

export type Arch = 'aarch64' | 'arm' | 'loongarch' | 'mips' | 'riscv' | 'pcie';
export type Status = 'stable' | 'beta';

export interface Chip {
  /** 芯片 / 平台名 */
  name: string;
  /** 厂商（不确定则留空） */
  vendor?: string;
  /** 所属驱动 */
  driver: string;
  arch: Arch;
  /** 速率描述 */
  speed: string;
  status: Status;
  /** 是否国产（仅在确定时标记） */
  domestic?: boolean;
  /** 已适配板卡 */
  boards?: string[];
  /** 文档链接 */
  href?: string;
}

export const archLabels: Record<Arch, string> = {
  aarch64: 'AArch64',
  arm: 'ARM',
  loongarch: 'LoongArch',
  mips: 'MIPS',
  riscv: 'RISC-V',
  pcie: 'PCIe 网卡',
};

const dw = '/docs/nic-driver/dw';

export const chips: Chip[] = [
  // ── DesignWare GMAC（SoC 集成） ──
  { name: 'RK3562', vendor: '瑞芯微', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, href: `${dw}/platform-support` },
  {
    name: 'RK3568', vendor: '瑞芯微', driver: 'DW GMAC', arch: 'aarch64', speed: '1G×2', status: 'stable', domestic: true,
    boards: ['AIO 官方板', 'EVB 官方板', 'Tronlong 官方板', 'ITOP 官方板', 'ADP 板卡', 'LubanCat'],
    href: `${dw}/platforms/rk3568`,
  },
  { name: 'RK3576', vendor: '瑞芯微', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, href: `${dw}/platform-support` },
  {
    name: 'RK3588', vendor: '瑞芯微', driver: 'DW GMAC', arch: 'aarch64', speed: '1G×2', status: 'stable', domestic: true,
    boards: ['Orange Pi 5', 'ITOP 官方板', 'EVB7 官方板', 'Tronlong 官方板'],
    href: `${dw}/platforms/rk3588`,
  },
  {
    name: 'D9', vendor: '芯驰科技', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true,
    boards: ['MYB-JD9X-I_V10', '飞凌'], href: `${dw}/platforms/d9`,
  },
  { name: 'CV186AH', vendor: '算能', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, boards: ['算能 CV186AH 开发板'], href: `${dw}/platform-support` },
  { name: 'KA200', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', boards: ['HS100'], href: `${dw}/platform-support` },
  { name: 'FTD2000', vendor: '飞腾', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, boards: ['汉为 FT-208-COM-B'], href: `${dw}/platform-support` },
  { name: 'FT2004', vendor: '飞腾', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, boards: ['汉为 FT-204-COM-B'], href: `${dw}/platform-support` },
  { name: 'FMQL 100tai', vendor: '复旦微', driver: 'DW GMAC', arch: 'aarch64', speed: '1G', status: 'stable', domestic: true, boards: ['FMQL 100tai'], href: `${dw}/platform-support` },
  { name: 'FMQL', vendor: '复旦微', driver: 'DW GMAC', arch: 'arm', speed: '1G', status: 'stable', domestic: true, boards: ['AG102 版本'], href: `${dw}/platform-support` },
  { name: 'LS2K2000', vendor: '龙芯中科', driver: 'DW GMAC', arch: 'loongarch', speed: '1G', status: 'stable', domestic: true, boards: ['众达板卡'], href: `${dw}/platform-support` },
  { name: 'LS2K1000LA', vendor: '龙芯中科', driver: 'DW GMAC', arch: 'loongarch', speed: '1G', status: 'stable', domestic: true, boards: ['龙芯派'], href: `${dw}/platforms/ls2k1000` },
  { name: 'LS2K300', vendor: '龙芯中科', driver: 'DW GMAC', arch: 'loongarch', speed: '1G', status: 'stable', domestic: true, boards: ['龙芯派'], href: `${dw}/platform-support` },
  { name: 'LS2K1500', vendor: '龙芯中科', driver: 'DW GMAC', arch: 'loongarch', speed: '1G', status: 'stable', domestic: true, boards: ['龙芯派'], href: `${dw}/platform-support` },
  { name: 'm300', driver: 'DW GMAC', arch: 'mips', speed: '1G', status: 'stable', href: `${dw}/platform-support` },
  { name: 'X2000', vendor: '君正', driver: 'DW GMAC', arch: 'mips', speed: '1G', status: 'stable', domestic: true, href: `${dw}/platform-support` },
  { name: 'sm90d325tnail', driver: 'DW GMAC', arch: 'riscv', speed: '1G', status: 'stable', href: `${dw}/platform-support` },

  // ── PCIe 独立网卡 ──
  { name: 'i210 / i350', vendor: 'Intel', driver: 'igb', arch: 'pcie', speed: '1G', status: 'stable', href: '/docs/nic-driver/intel/igb' },
  { name: 'I225 / I226', vendor: 'Intel', driver: 'igc', arch: 'pcie', speed: '2.5G', status: 'stable', href: '/docs/nic-driver/intel/igc' },
  { name: 'X710 / XL710', vendor: 'Intel', driver: 'i40e', arch: 'pcie', speed: '40G', status: 'stable', href: '/docs/nic-driver/intel/i40e' },
  { name: 'WX1860', vendor: '网讯科技', driver: 'ngbe', arch: 'pcie', speed: '1G×4', status: 'stable', domestic: true, href: '/docs/nic-driver/wangxun/ngbe' },
  { name: 'WX1820', vendor: '网讯科技', driver: 'txgbe', arch: 'pcie', speed: '10G', status: 'stable', domestic: true, href: '/docs/nic-driver/wangxun/txgbe' },
  { name: 'N400', vendor: '沐创科技', driver: 'rnp', arch: 'pcie', speed: '1G×4', status: 'stable', domestic: true, href: '/docs/nic-driver/mucse/rnp' },
  { name: 'N500', vendor: '沐创科技', driver: 'rnp500', arch: 'pcie', speed: '1G×4', status: 'stable', domestic: true, href: '/docs/nic-driver/mucse/rnp500' },
  { name: 'YT6801', vendor: '裕太微', driver: 'yt6801', arch: 'pcie', speed: '1G', status: 'stable', domestic: true, href: '/docs/nic-driver/yt6801' },
  { name: 'FTD3000', vendor: '飞腾', driver: 'phytnic', arch: 'pcie', speed: '1G/10G', status: 'beta', domestic: true, href: '/docs/nic-driver/phytium' },
];

export const chipStats = {
  total: chips.length,
  domestic: chips.filter((c) => c.domestic).length,
  /** CPU 架构数（不含「PCIe 网卡」这一分类） */
  archs: new Set(chips.filter((c) => c.arch !== 'pcie').map((c) => c.arch)).size,
  boards: chips.reduce((n, c) => n + (c.boards?.length ?? 0), 0),
  vendors: [...new Set(chips.map((c) => c.vendor).filter(Boolean))] as string[],
};
