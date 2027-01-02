// 自动生成：由 en.json 转换（esbuild 打包 JSON 会转义中文）
const EN_DICT: Record<string, string> = {
    "settings.abort-git-commands-after-this-many-seconds-witho":
        "Abort Git commands after this many seconds without output. Progress output resets the timer. Set to 0 to disable. Restart Obsidian to apply.",
    "settings.add-stage-unstage-and-add-to-gitignore-actions-t":
        "Add Stage, Unstage, and Add to .gitignore actions to the file menu.",
    "settings.additional-environment-variables":
        "Additional environment variables",
    "settings.additional-path-environment-variable-paths":
        "Additional PATH environment variable paths",
    "settings.advanced": "Advanced",
    "settings.also-notify-when-a-commit-or-push-finds-no-chang":
        "Also notify when a commit or push finds no changes.",
    "settings.authentication-and-commit-author":
        "Authentication and commit author.",
    "settings.auto-automatic-after-stopping-file-edits":
        "Auto ${automatic} after stopping file edits",
    "settings.auto-automatic-glob-mode": "Auto ${automatic} glob mode",
    "settings.auto-automatic-interval-minutes":
        "Auto ${automatic} interval (minutes)",
    "settings.auto-pull-interval-minutes": "Auto pull interval (minutes)",
    "settings.auto-push-interval-minutes": "Auto push interval (minutes)",
    "settings.automatic": "Automatic",
    "settings.automatically-pull-commits-when-obsidian-starts":
        "Automatically pull commits when Obsidian starts.",
    "settings.automatically-refresh-source-control-view-on-fil":
        "Automatically refresh source control view on file changes",
    "settings.choose-the-folder-containing-the-git-repository-":
        "Choose the folder containing the Git repository. Leave empty when the repository is at the root.",
    "settings.combine-local-unpushed-commits-into-one-before-p":
        "Combine local unpushed commits into one before pushing. No force-push is needed.",
    "settings.commands-to-stage-and-reset-hunks-and-navigate-b":
        "Commands to stage and reset hunks and navigate between them.",
    "settings.commit": "Commit",
    "settings.commit-and-sync-and-pull-update-submodules-track":
        "Commit-and-sync and pull update submodules. Tracking branches must be configured for each submodule.",
    "settings.commit-hash-author-date-and-age-coloring-next-to":
        "Commit hash, author, date, and age coloring next to each line.",
    "settings.commit-message-on-auto-automatic":
        "Commit message on auto ${automatic}",
    "settings.commit-message-on-manual-commit":
        "Commit message on manual commit",
    "settings.commit-message-script": "Commit message script",
    "settings.commit-messages-and-placeholders":
        "Commit messages and placeholders.",
    "settings.copy-debug-information": "Copy debug information",
    "settings.custom-git-binary-path": "Custom Git binary path",
    "settings.custom-git-directory-path-instead-of-git":
        "Custom Git directory path (instead of .git)",
    "settings.date-placeholder-format": "{{date}} placeholder format",
    "settings.debugging-and-logging": "Debugging and logging",
    "settings.disable-on-slower-machines-if-this-causes-lag":
        "Disable on slower machines if this causes lag.",
    "settings.disable-on-this-device": "Disable on this device",
    "settings.donate": "Donate",
    "settings.editor": "Editor",
    "settings.enable-to-use-one-interval-for-commits-and-anoth":
        "Enable to use one interval for commits and another for pushes.",
    "settings.exclude-leaves-matching-files-unstaged-include-s":
        "Exclude leaves matching files unstaged. Include stages only matching files; an empty include list commits staged files only. Configured globs override the vault limit for auto staging.",
    "settings.file-menu-integration": "File menu integration",
    "settings.git-inactivity-timeout-seconds":
        "Git inactivity timeout (seconds)",
    "settings.git-is-not-ready": "Git is not ready",
    "settings.git-server-password-or-access-token":
        "Git server password or access token",
    "settings.globs-for-auto-automatic": "Globs for auto ${automatic}",
    "settings.history-source-control-and-diff-views":
        "History, source control, and diff views.",
    "settings.hostname-placeholder-replacement":
        "{{hostname}} placeholder replacement",
    "settings.hunk-commands": "Hunk commands",
    "settings.identity": "Identity",
    "settings.import-shell-environment": "Import shell environment",
    "settings.interface": "Interface",
    "settings.limit-file-operations-to-the-vault":
        "Limit file operations to the vault",
    "settings.limit-status-staging-unstaging-discarding-and-su":
        "Limit status, staging, unstaging, discarding, and submodule updates to the vault where possible. Configured auto commit globs take precedence for automatic staging. Repository history and remote actions remain repository-wide.",
    "settings.line-author-information": "Line author information",
    "settings.list-filenames-affected-by-commit-in-the-commit-":
        "List filenames affected by commit in the commit body",
    "settings.maximum-milliseconds-to-compute-a-detailed-split":
        "Maximum milliseconds to compute a detailed split diff. Read-only diffs use ten times this value.",
    "settings.may-contain-sensitive-settings":
        "May contain sensitive settings.",
    "settings.merge-conflict-resolution-hunk-controls-and-line":
        "Merge conflict resolution, hunk controls, and line author information.",
    "settings.milliseconds-to-wait-after-a-file-change-before-":
        "Milliseconds to wait after a file change before refreshing. Minimum 500.",
    "settings.notifications-status-bar-and-file-menu":
        "Notifications, status bar, and file menu.",
    "settings.one-key-value-pair-per-line": "One KEY=VALUE pair per line.",
    "settings.one-path-per-line": "One path per line.",
    "settings.one-repository-relative-git-glob-per-line-with-a":
        "One repository-relative Git glob per line, with / as the separator. For example, scripts/** matches a folder and **/*.tmp matches files anywhere. An empty include list stages no unstaged files.",
    "settings.path-to-the-git-executable-for-a-custom-installa":
        "Path to the Git executable for a custom installation.",
    "settings.placeholders-date-hostname-numfiles-and-files":
        "Placeholders: {{date}}, {{hostname}}, {{numFiles}}, and {{files}}.",
    "settings.placeholders-date-hostname-numfiles-and-files-le":
        "Placeholders: {{date}}, {{hostname}}, {{numFiles}}, and {{files}}. Leave empty to require manual input.",
    "settings.preview-commit-message": "Preview commit message",
    "settings.pull-changes-every-x-minutes-set-to-0-to-disable":
        "Pull changes every X minutes. Set to 0 to disable.",
    "settings.pull-commits-as-part-of-commit-and-sync":
        "Pull commits as part of commit-and-sync.",
    "settings.pull-merge-and-commit-and-sync-behavior":
        "Pull, merge, and commit-and-sync behavior.",
    "settings.pull-on-commit-and-sync": "Pull on commit-and-sync",
    "settings.pull-on-startup": "Pull on startup",
    "settings.push-after-committing-disabling-turns-commit-and":
        "Push after committing. Disabling turns commit-and-sync into a local commit, with an optional pull.",
    "settings.push-commits-every-x-minutes-set-to-0-to-disable":
        "Push commits every X minutes. Set to 0 to disable.",
    "settings.push-on-commit-and-sync": "Push on commit-and-sync",
    "settings.recurse-checkout-on-submodules-when-switching-th":
        "Recurse checkout on submodules when switching the root repository.",
    "settings.refresh-the-shell-environment-and-apply-the-conf":
        "Refresh the shell environment and apply the configured variables to Git.",
    "settings.reload-with-new-environment-variables":
        "Reload with new environment variables",
    "settings.repository-author-email": "Repository author email",
    "settings.repository-author-name": "Repository author name",
    "settings.repository-folder-within-the-vault":
        "Repository folder within the vault",
    "settings.repository-paths-git-environment-and-device-opti":
        "Repository paths, Git environment, and device options.",
    "settings.requires-the-automatic-interval-not-to-be-0-wait":
        "Requires the ${automatic} interval not to be 0. Waits for file edits to stop before the next auto ${automatic}.",
    "settings.resolved-from-the-custom-base-path-or-vault-root":
        "Resolved from the custom base path or vault root. Restart Obsidian to apply. Use backslashes on Windows.",
    "settings.restart-obsidian-for-this-change-to-take-effect":
        "Restart Obsidian for this change to take effect.",
    "settings.run-with-sh-c-to-generate-a-commit-message-place":
        "Run with 'sh -c' to generate a commit message. Placeholders: {{hostname}}, {{date}}.",
    "settings.scheduled-commit-pull-and-push-routines":
        "Scheduled commit, pull, and push routines.",
    "settings.select-or-create-a-secret-stored-on-this-device-":
        "Select or create a secret stored on this device for this vault.",
    "settings.set-a-hostname-for-this-device-defaults-to-the-o":
        "Set a hostname for this device. Defaults to the OS hostname on desktop.",
    "settings.sets-the-last-auto-automatic-timestamp-to-the-la":
        "Sets the last auto ${automatic} timestamp to the latest commit timestamp, reducing the frequency after manual commits.",
    "settings.show-branch-status-bar": "Show branch status bar",
    "settings.show-colored-change-markers-in-the-editor-and-st":
        "Show colored change markers in the editor and stage, reset, or preview hunks.",
    "settings.show-date": "Show date",
    "settings.show-error-notices-for-git-operations":
        "Show error notices for Git operations.",
    "settings.show-error-notifications": "Show error notifications",
    "settings.show-informational-notifications":
        "Show informational notifications",
    "settings.show-notices-about-git-operations-the-status-bar":
        "Show notices about Git operations. The status bar still shows updates when this is off.",
    "settings.show-notifications-when-nothing-changed":
        "Show notifications when nothing changed",
    "settings.show-status-bar": "Show status bar",
    "settings.show-the-count-of-modified-files-in-the-status-b":
        "Show the count of modified files in the status bar",
    "settings.signs": "Signs",
    "settings.source-control-view-refresh-interval":
        "Source control view refresh interval",
    "settings.split-diff-computation-time-limit-ms":
        "Split diff computation time limit (ms)",
    "settings.squash-commits-before-push": "Squash commits before push",
    "settings.stage-all-changes-when-nothing-is-staged":
        "Stage all changes when nothing is staged",
    "settings.start-the-automatic-automatic-timer-from-the-lat":
        "Start the automatic ${automatic} timer from the latest commit",
    "settings.submodule-recurse-checkout-switch":
        "Submodule recurse checkout/switch",
    "settings.support-continued-development-of-the-plugin":
        "Support continued development of the plugin.",
    "settings.sync": "Sync",
    "settings.this-setting-is-not-synced": "This setting is not synced.",
    "settings.this-settings-differentintervalcommitandpush":
        "${this.settings.differentIntervalCommitAndPush ? ",
    "settings.update-submodules": "Update submodules",
    "settings.use-separate-commit-and-push-intervals":
        "Use separate commit and push intervals",
    "settings.use-your-shell-s-exported-variables-to-find-inst":
        "Use your shell's exported variables to find installed tools and SSH agents. Bash, Zsh, and Fish on macOS and Linux.",
    "settings.username-on-your-git-server": "Username on your Git server",
    "settings.uses-the-date-placeholder-format":
        "Uses the {{date}} placeholder format.",
    "settings.views": "Views",
    "settings.when-the-repository-is-ready-automatic-routines-":
        "When the repository is ready, automatic routines, commit, sync, and editor settings become available. Check the repository paths and Git configuration under Advanced.",
    "settings.when-using-commit-with-nothing-staged-stage-and-":
        "When using Commit with nothing staged, stage and commit all changes. Commit all changes and Commit-and-sync are unaffected.",
    "settings.zh-0e5bc5c80c": "离开编辑器时自动保存并推送",
    "settings.zh-169c3176be": "窗口获得焦点时检查本地/远端",
    "settings.zh-35311db83d":
        "回到 Obsidian 时自动比较本地和远端，不一致就让你选推送 / 拉取 / 忽略。",
    "settings.zh-61af86d90a": "写完退回主界面就自动提交并推送到 GitHub。",
    "settings.zh-8ea879236f": "停止编辑多少秒后再保存，防止频繁提交。",
    "settings.zh-bafc83417b": "自动保存延迟（秒）",
};

export default EN_DICT;
