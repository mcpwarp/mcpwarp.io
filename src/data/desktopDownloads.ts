// Single source of truth for the desktop app downloads. Used by
// src/components/DesktopDownload.astro, src/pages/download/[...path].astro,
// the Download link in src/components/Header.astro, and on the home page
// (src/pages/index.astro) the "Download the app" button and the Desktop app /
// CLI tabs in "Four steps to a public URL".
export const desktopReleaseLive = true;

// /download/ is built when the release is live, and always in dev.
export const showDownloadPage = desktopReleaseLive || import.meta.env.MODE !== 'production';

export type DesktopOs = 'macos' | 'windows' | 'linux';
export type DesktopArch = 'x64' | 'arm64';
export type DesktopKind = 'dmg' | 'exe' | 'deb' | 'appimage';

export type DesktopAsset = {
  os: DesktopOs;
  arch: DesktopArch;
  kind: DesktopKind;
  file: string;
  label: string;
};

export const desktopRepoUrl = 'https://github.com/mcpwarp/mcpwarp-desktop';
export const desktopReleasesUrl = `${desktopRepoUrl}/releases`;
// GitHub redirects /releases/latest/download/<file> to that file in the newest
// release, so these links never need a version number.
export const desktopDownloadBaseUrl = `${desktopReleasesUrl}/latest/download`;

export const desktopAssets: DesktopAsset[] = [
  { os: 'macos', arch: 'arm64', kind: 'dmg', file: 'mcpwarp_aarch64.dmg', label: 'Apple Silicon (.dmg)' },
  { os: 'windows', arch: 'x64', kind: 'exe', file: 'mcpwarp_x64-setup.exe', label: 'x64 installer (.exe)' },
  { os: 'windows', arch: 'arm64', kind: 'exe', file: 'mcpwarp_arm64-setup.exe', label: 'arm64 installer (.exe)' },
  { os: 'linux', arch: 'x64', kind: 'deb', file: 'mcpwarp_amd64.deb', label: 'x64 .deb' },
  { os: 'linux', arch: 'x64', kind: 'appimage', file: 'mcpwarp_amd64.AppImage', label: 'x64 AppImage' },
  { os: 'linux', arch: 'arm64', kind: 'deb', file: 'mcpwarp_arm64.deb', label: 'arm64 .deb' },
  { os: 'linux', arch: 'arm64', kind: 'appimage', file: 'mcpwarp_aarch64.AppImage', label: 'arm64 AppImage' },
];

export const desktopDownloadUrl = (asset: DesktopAsset) => `${desktopDownloadBaseUrl}/${asset.file}`;
