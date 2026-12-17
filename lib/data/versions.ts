/**
 * 组件版本号。
 *
 * 数据文件保留在 docs/public/versions.json：各产品仓库的 Jenkins 流水线通过
 * scripts/update_version.py 更新该文件并 `git add docs/public/versions.json`，
 * 路径不变即可零改动兼容。推送后 GitHub Actions 会重新构建站点。
 */
import versions from '../../docs/public/versions.json';

export type VersionKey = keyof typeof versions;
export type VersionInfo = (typeof versions)[VersionKey];

export default versions;
