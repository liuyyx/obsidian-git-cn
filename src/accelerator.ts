import type ObsidianGit from "src/main";

/**
 * 加速站（gh.liuyyx.top 这类 GitHub 镜像）：
 * 用仓库级 git config 的 url.<镜像>/https://github.com/.insteadOf 把
 * fetch / pull / ls-remote 改走镜像；push 仍走原来的 github 地址
 * （同时给 origin 设 pushurl，避免 push 被写进只读镜像）。
 */
export const ACCEL_KEY = (base: string) =>
    `url.${base.replace(/\/+$/, "")}/https://github.com/.insteadOf`;

export async function applyAccelerator(plugin: ObsidianGit): Promise<void> {
    const gm = plugin.gitManager;
    if (!gm || !plugin.gitReady) return;
    const base = (plugin.settings.acceleratorBase || "").trim();
    const key = ACCEL_KEY(base || "https://gh.liuyyx.top");

    if (plugin.settings.acceleratorEnabled && base) {
        // 记住原始 remote 地址，push 走它
        const rawUrl = await gm.getConfig("remote.origin.url");
        const curPush = await gm.getConfig("remote.origin.pushurl");
        if (rawUrl && !curPush && !rawUrl.startsWith(base)) {
            await gm.setConfig("remote.origin.pushurl", rawUrl);
        }
        await gm.setConfig(key, "https://github.com/");
        plugin.displayMessage?.(`已启用加速站：${base}`);
    } else {
        await gm.setConfig(key, undefined);
        const rawUrl = await gm.getConfig("remote.origin.url");
        const curPush = await gm.getConfig("remote.origin.pushurl");
        if (curPush && rawUrl && curPush === rawUrl) {
            await gm.setConfig("remote.origin.pushurl", undefined);
        }
    }
}
