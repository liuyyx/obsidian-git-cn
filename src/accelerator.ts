import type ObsidianGit from "src/main";

/**
 * 加速站（如 https://gh.liuyyx.top）：
 *  - 开启：remote.origin.url 改成 镜像/原地址（fetch、pull 走镜像），
 *          remote.origin.pushurl 设回原地址（push 仍直连 github）。
 *  - 关闭：把 url 还原、pushurl 清掉。
 * 说明：不能用 url.*.insteadOf，因为它连 pushurl 一起改写。
 */
export const ACCEL_INSTEADOF = (base: string) =>
    `url.${base.replace(/\/+$/, "")}/https://github.com/.insteadOf`;

function strip(base: string, url: string): string {
    const b = base.replace(/\/+$/, "");
    return url.startsWith(b + "/") ? url.slice(b.length + 1) : url;
}

export async function applyAccelerator(plugin: ObsidianGit): Promise<void> {
    const gm = plugin.gitManager;
    if (!gm || !plugin.gitReady) return;
    const base = (plugin.settings.acceleratorBase || "https://gh.liuyyx.top")
        .trim()
        .replace(/\/+$/, "");

    // 清理旧版留下的 insteadOf
    await gm.setConfig(ACCEL_INSTEADOF(base), undefined).catch(() => {});

    const url = await gm.getConfig("remote.origin.url");
    if (!url) return;

    if (plugin.settings.acceleratorEnabled) {
        if (!url.startsWith(base + "/")) {
            await gm.setConfig("remote.origin.url", base + "/" + url);
            await gm.setConfig("remote.origin.pushurl", url);
        }
        plugin.displayMessage?.(`已启用加速站：${base}`);
    } else {
        if (url.startsWith(base + "/")) {
            const plain = strip(base, url);
            await gm.setConfig("remote.origin.url", plain);
            const p = await gm.getConfig("remote.origin.pushurl");
            if (p === plain)
                await gm.setConfig("remote.origin.pushurl", undefined);
        }
    }
}
