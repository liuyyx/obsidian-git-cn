import { Modal, Notice, Setting } from "obsidian";
import type ObsidianGit from "./main";

/**
 * 快速同步：
 *  - 离开编辑器（active-leaf-change 到非 markdown 视图）时自动 commit + push
 *  - 回到 Obsidian / 手动拉取时，先比较本地与远端，不一致就弹窗让用户选
 */
export type Divergence =
    "same" | "local-ahead" | "remote-ahead" | "diverged" | "unknown";

export class QuickSync {
    private timer?: number;
    private running = false;
    private lastAuto?: number;
    private lastNotice = "";

    constructor(private readonly plugin: ObsidianGit) {}

    get settings() {
        return this.plugin.settings;
    }

    // ───────── 自动保存 + 推送 ─────────

    /** 从编辑器退回主界面时调用（带防抖） */
    onLeaveEditor() {
        if (!this.settings.quickAutoSaveOnExit || !this.plugin.gitReady) return;
        if (this.plugin.localStorage.getPausedAutomatics()) return;
        window.clearTimeout(this.timer);
        this.timer = window.setTimeout(
            () => void this.autoSaveAndPush(),
            Math.max(1, this.settings.quickAutoSaveDelaySec) * 1000
        );
    }

    private async autoSaveAndPush() {
        if (this.running) return;
        if (this.lastAuto && Date.now() - this.lastAuto < 15_000) return; // 防连击
        this.running = true;
        this.lastAuto = Date.now();
        try {
            const res = await this.plugin.gitActions.commitAndSync({
                fromAutoBackup: true,
                mode: "all",
            });
            if (res.status === "success") {
                this.notify("已自动保存并推送");
            }
        } catch (e) {
            console.error("[quickSync] auto save failed", e);
            this.notify("自动保存失败：" + String(e).slice(0, 80));
        } finally {
            this.running = false;
        }
    }

    private notify(msg: string) {
        if (msg === this.lastNotice) return;
        this.lastNotice = msg;
        new Notice("[Git] " + msg, 4000);
    }

    // ───────── 本地/远端一致性检查 ─────────

    async compareLocalRemote(): Promise<Divergence> {
        try {
            const gm = this.plugin.gitManager;
            const info = await gm.branchInfo();
            if (!info.tracking || !info.current) return "unknown";
            const ahead = (info as { ahead?: number }).ahead;
            const behind = (info as { behind?: number }).behind;
            if (typeof ahead === "number" && typeof behind === "number") {
                if (ahead === 0 && behind === 0) return "same";
                if (ahead > 0 && behind === 0) return "local-ahead";
                if (behind > 0 && ahead === 0) return "remote-ahead";
                return "diverged";
            }
            const unpushed = await gm.getUnpushedCommits();
            if (unpushed > 0) return "local-ahead";
            return "same";
        } catch (e) {
            console.error("[quickSync] compare failed", e);
            return "unknown";
        }
    }

    /** 拉取前先比一下；不一致就弹窗让用户选择 */
    async pullWithCheck(interactive = true): Promise<void> {
        if (this.running) return;
        this.running = true;
        try {
            await this.plugin.gitActions.fetch();
            const state = await this.compareLocalRemote();
            if (state === "same" || state === "remote-ahead") {
                await this.plugin.gitActions.pullChangesFromRemote();
                if (state === "remote-ahead") this.notify("已拉取远端更新");
                else this.notify("本地与远端一致");
                return;
            }
            if (!interactive) {
                this.notify(
                    state === "local-ahead"
                        ? "本地有新提交，未推送"
                        : "本地与远端都有改动，需手动处理"
                );
                return;
            }
            new DivergenceModal(this.plugin, state, {
                push: () => void this.plugin.gitActions.push(),
                pull: () => void this.plugin.gitActions.pullChangesFromRemote(),
                ignore: () => this.notify("已忽略，稍后再来"),
            }).open();
        } finally {
            this.running = false;
        }
    }

    /** Obsidian 窗口重新获得焦点时调用（可选） */
    onFocus() {
        if (!this.settings.quickCheckOnFocus) return;
        void this.pullWithCheck(true);
    }
}

const LABEL: Record<Divergence, { title: string; desc: string }> = {
    same: { title: "本地与远端一致", desc: "没有区别。" },
    "local-ahead": {
        title: "本地比远端新",
        desc: "你有还没推上去的改动。可以推送到 GitHub，或先忽略。",
    },
    "remote-ahead": {
        title: "远端比本地新",
        desc: "GitHub 上有新内容，可以直接拉取。",
    },
    diverged: {
        title: "本地和远端都有改动",
        desc: "两边不一致。推会把本地传上去，拉会把远端取下来，可能产生冲突。",
    },
    unknown: {
        title: "无法比较",
        desc: "可能是还没设置远端仓库，或当前分支没有跟踪远端分支。",
    },
};

export class DivergenceModal extends Modal {
    constructor(
        private readonly plugin: ObsidianGit,
        private readonly state: Divergence,
        private readonly actions: {
            push: () => void;
            pull: () => void;
            ignore: () => void;
        }
    ) {
        super(plugin.app);
    }

    onOpen() {
        const { contentEl, titleEl } = this;
        const info = LABEL[this.state];
        titleEl.setText("同步检查 · " + info.title);
        contentEl.createEl("p", { text: info.desc });
        contentEl.createEl("p", {
            text:
                this.state === "diverged"
                    ? "建议：先「推送」把本地改动传到 GitHub，再「拉取」。"
                    : "",
            cls: "mod-warning",
        });

        new Setting(contentEl)
            .addButton((b) =>
                b
                    .setButtonText("推送到 GitHub")
                    .setCta()
                    .onClick(() => {
                        this.close();
                        this.actions.push();
                    })
            )
            .addButton((b) =>
                b.setButtonText("从 GitHub 拉取").onClick(() => {
                    this.close();
                    this.actions.pull();
                })
            )
            .addButton((b) =>
                b.setButtonText("忽略").onClick(() => {
                    this.close();
                    this.actions.ignore();
                })
            );
    }

    onClose() {
        this.contentEl.empty();
    }
}
