// 自动生成：由 zh-cn.json 转换（esbuild 打包 JSON 会转义中文）
const ZH_CN_DICT: Record<string, string> = {
    "settings.abort-git-commands-after-this-many-seconds-witho":
        "在无输出超过这么多秒后中止 Git 命令。进度输出会重置计时器。设为 0 可禁用。重启 Obsidian 后生效。",
    "settings.add-stage-unstage-and-add-to-gitignore-actions-t":
        "在文件菜单中添加「暂存」「取消暂存」和「添加到 .gitignore」操作。",
    "settings.additional-environment-variables": "额外的环境变量",
    "settings.additional-path-environment-variable-paths":
        "额外的 PATH 环境变量路径",
    "settings.advanced": "高级",
    "settings.also-notify-when-a-commit-or-push-finds-no-chang":
        "提交或推送未发现变更时也通知。",
    "settings.authentication-and-commit-author": "身份验证与提交作者。",
    "settings.auto-automatic-after-stopping-file-edits":
        "停止文件编辑后自动${automatic}",
    "settings.auto-automatic-glob-mode": "自动${automatic}的 glob 匹配模式",
    "settings.auto-automatic-interval-minutes": "自动${automatic}间隔（分钟）",
    "settings.auto-pull-interval-minutes": "自动拉取间隔（分钟）",
    "settings.auto-push-interval-minutes": "自动推送间隔（分钟）",
    "settings.automatic": "自动",
    "settings.automatically-pull-commits-when-obsidian-starts":
        "Obsidian 启动时自动拉取提交。",
    "settings.automatically-refresh-source-control-view-on-fil":
        "文件变更时自动刷新源代码管理视图",
    "settings.choose-the-folder-containing-the-git-repository-":
        "选择包含 Git 仓库的文件夹。仓库位于根目录时留空。",
    "settings.combine-local-unpushed-commits-into-one-before-p":
        "推送前把本地未推送的提交合并为一个。无需强制推送。",
    "settings.commands-to-stage-and-reset-hunks-and-navigate-b":
        "用于暂存和重置差异块、以及在差异块之间导航的命令。",
    "settings.commit": "提交",
    "settings.commit-and-sync-and-pull-update-submodules-track":
        "提交并同步以及拉取会更新子模块。必须为每个子模块配置跟踪分支。",
    "settings.commit-hash-author-date-and-age-coloring-next-to":
        "在每行旁显示提交哈希、作者、日期和时间远近的着色。",
    "settings.commit-message-on-auto-automatic": "自动${automatic}时的提交信息",
    "settings.commit-message-on-manual-commit": "手动提交时的提交信息",
    "settings.commit-message-script": "提交信息脚本",
    "settings.commit-messages-and-placeholders": "提交信息与占位符。",
    "settings.copy-debug-information": "复制调试信息",
    "settings.custom-git-binary-path": "自定义 Git 可执行文件路径",
    "settings.custom-git-directory-path-instead-of-git":
        "自定义 Git 目录路径（替代 .git）",
    "settings.date-placeholder-format": "{{date}} 占位符格式",
    "settings.debugging-and-logging": "调试与日志",
    "settings.disable-on-slower-machines-if-this-causes-lag":
        "如果造成卡顿，可在较慢的机器上禁用。",
    "settings.disable-on-this-device": "在此设备上禁用",
    "settings.donate": "捐赠",
    "settings.editor": "编辑器",
    "settings.enable-to-use-one-interval-for-commits-and-anoth":
        "启用后，提交和推送可使用不同的间隔。",
    "settings.exclude-leaves-matching-files-unstaged-include-s":
        "排除会使匹配的文件保持未暂存。包含只会暂存匹配的文件；包含列表为空时仅提交已暂存的文件。已配置的 glob 会覆盖笔记库对自动暂存的限制。",
    "settings.file-menu-integration": "文件菜单集成",
    "settings.git-inactivity-timeout-seconds": "Git 无活动超时（秒）",
    "settings.git-is-not-ready": "Git 尚未就绪",
    "settings.git-server-password-or-access-token": "Git 服务器密码或访问令牌",
    "settings.globs-for-auto-automatic": "自动${automatic}的 glob 规则",
    "settings.history-source-control-and-diff-views":
        "历史记录、源代码管理与差异视图。",
    "settings.hostname-placeholder-replacement": "{{hostname}} 占位符替换",
    "settings.hunk-commands": "差异块命令",
    "settings.identity": "身份",
    "settings.import-shell-environment": "导入 shell 环境",
    "settings.interface": "界面",
    "settings.limit-file-operations-to-the-vault": "将文件操作限制在笔记库内",
    "settings.limit-status-staging-unstaging-discarding-and-su":
        "尽可能把状态查询、暂存、取消暂存、丢弃和子模块更新限制在笔记库内。自动暂存时，已配置的自动提交 glob 优先。仓库历史与远端操作仍作用于整个仓库。",
    "settings.line-author-information": "行作者信息",
    "settings.list-filenames-affected-by-commit-in-the-commit-":
        "在提交正文中列出该提交影响的文件名",
    "settings.maximum-milliseconds-to-compute-a-detailed-split":
        "计算详细拆分差异的最长毫秒数。只读差异使用该值的十倍。",
    "settings.may-contain-sensitive-settings": "可能包含敏感设置。",
    "settings.merge-conflict-resolution-hunk-controls-and-line":
        "合并冲突解决、差异块控制与行作者信息。",
    "settings.milliseconds-to-wait-after-a-file-change-before-":
        "文件变更后刷新前的等待毫秒数。最小 500。",
    "settings.notifications-status-bar-and-file-menu":
        "通知、状态栏与文件菜单。",
    "settings.one-key-value-pair-per-line": "每行一个 KEY=VALUE 键值对。",
    "settings.one-path-per-line": "每行一个路径。",
    "settings.one-repository-relative-git-glob-per-line-with-a":
        "每行一个相对于仓库的 Git glob，使用 / 作为分隔符。例如，scripts/** 匹配一个文件夹，**/*.tmp 匹配任意位置的文件。包含列表为空时不暂存任何未暂存文件。",
    "settings.path-to-the-git-executable-for-a-custom-installa":
        "自定义安装时 Git 可执行文件的路径。",
    "settings.placeholders-date-hostname-numfiles-and-files":
        "占位符：{{date}}、{{hostname}}、{{numFiles}} 和 {{files}}。",
    "settings.placeholders-date-hostname-numfiles-and-files-le":
        "占位符：{{date}}、{{hostname}}、{{numFiles}} 和 {{files}}。留空则需手动输入。",
    "settings.preview-commit-message": "预览提交信息",
    "settings.pull-changes-every-x-minutes-set-to-0-to-disable":
        "每 X 分钟拉取一次更改。设为 0 可禁用。",
    "settings.pull-commits-as-part-of-commit-and-sync":
        "在提交并同步时一并拉取提交。",
    "settings.pull-merge-and-commit-and-sync-behavior":
        "拉取、合并与提交并同步的行为。",
    "settings.pull-on-commit-and-sync": "提交并同步时拉取",
    "settings.pull-on-startup": "启动时拉取",
    "settings.push-after-committing-disabling-turns-commit-and":
        "提交后推送。禁用后，提交并同步将变为本地提交，并可选拉取。",
    "settings.push-commits-every-x-minutes-set-to-0-to-disable":
        "每 X 分钟推送一次提交。设为 0 可禁用。",
    "settings.push-on-commit-and-sync": "提交并同步时推送",
    "settings.recurse-checkout-on-submodules-when-switching-th":
        "切换根仓库时对子模块递归检出。",
    "settings.refresh-the-shell-environment-and-apply-the-conf":
        "刷新 shell 环境，并把已配置的变量应用到 Git。",
    "settings.reload-with-new-environment-variables":
        "使用新的环境变量重新加载",
    "settings.repository-author-email": "仓库作者邮箱",
    "settings.repository-author-name": "仓库作者姓名",
    "settings.repository-folder-within-the-vault": "笔记库内的仓库文件夹",
    "settings.repository-paths-git-environment-and-device-opti":
        "仓库路径、Git 环境与设备选项。",
    "settings.requires-the-automatic-interval-not-to-be-0-wait":
        "要求 ${automatic} 间隔不为 0。在下一次自动 ${automatic} 前会等待文件编辑停止。",
    "settings.resolved-from-the-custom-base-path-or-vault-root":
        "从自定义基础路径或笔记库根目录解析。重启 Obsidian 生效。Windows 上请使用反斜杠。",
    "settings.restart-obsidian-for-this-change-to-take-effect":
        "重启 Obsidian 以使此更改生效。",
    "settings.run-with-sh-c-to-generate-a-commit-message-place":
        "使用 'sh -c' 运行以生成提交信息。占位符：{{hostname}}、{{date}}。",
    "settings.scheduled-commit-pull-and-push-routines":
        "定时执行提交、拉取和推送例程。",
    "settings.select-or-create-a-secret-stored-on-this-device-":
        "为这个笔记库选择或创建一个保存在本设备上的密钥。",
    "settings.set-a-hostname-for-this-device-defaults-to-the-o":
        "为这台设备设置主机名。桌面端默认使用操作系统主机名。",
    "settings.sets-the-last-auto-automatic-timestamp-to-the-la":
        "把上次自动 ${automatic} 的时间戳设为最新提交的时间戳，以降低手动提交后的触发频率。",
    "settings.show-branch-status-bar": "显示分支状态栏",
    "settings.show-colored-change-markers-in-the-editor-and-st":
        "在编辑器中显示彩色变更标记，并可暂存、重置或预览差异块。",
    "settings.show-date": "显示日期",
    "settings.show-error-notices-for-git-operations":
        "显示 Git 操作的错误提示。",
    "settings.show-error-notifications": "显示错误通知",
    "settings.show-informational-notifications": "显示信息类通知",
    "settings.show-notices-about-git-operations-the-status-bar":
        "显示 Git 操作的通知。关闭后状态栏仍会显示更新。",
    "settings.show-notifications-when-nothing-changed": "无变化时也显示通知",
    "settings.show-status-bar": "显示状态栏",
    "settings.show-the-count-of-modified-files-in-the-status-b":
        "在状态栏显示已修改文件的数量",
    "settings.signs": "标记",
    "settings.source-control-view-refresh-interval": "源代码管理视图刷新间隔",
    "settings.split-diff-computation-time-limit-ms":
        "拆分差异计算时间上限（毫秒）",
    "settings.squash-commits-before-push": "推送前压缩提交",
    "settings.stage-all-changes-when-nothing-is-staged":
        "没有已暂存内容时暂存所有更改",
    "settings.start-the-automatic-automatic-timer-from-the-lat":
        "从最新提交开始计算自动 ${automatic} 计时器",
    "settings.submodule-recurse-checkout-switch": "子模块递归检出/切换",
    "settings.support-continued-development-of-the-plugin":
        "支持插件的持续开发。",
    "settings.sync": "同步",
    "settings.this-setting-is-not-synced": "此设置不会同步。",
    "settings.this-settings-differentintervalcommitandpush":
        "${this.settings.differentIntervalCommitAndPush ? ",
    "settings.update-submodules": "更新子模块",
    "settings.use-separate-commit-and-push-intervals":
        "使用独立的提交与推送间隔",
    "settings.use-your-shell-s-exported-variables-to-find-inst":
        "使用 shell 导出的变量来查找已安装的工具和 SSH 代理。支持 macOS 和 Linux 上的 Bash、Zsh 和 Fish。",
    "settings.username-on-your-git-server": "Git 服务器上的用户名",
    "settings.uses-the-date-placeholder-format": "使用 {{date}} 占位符格式。",
    "settings.views": "视图",
    "settings.when-the-repository-is-ready-automatic-routines-":
        "仓库准备就绪后，自动例程、提交、同步和编辑器设置即可使用。请在「高级」中检查仓库路径和 Git 配置。",
    "settings.when-using-commit-with-nothing-staged-stage-and-":
        "在没有暂存内容时使用「提交」，会暂存并提交所有更改。「提交所有更改」和「提交并同步」不受影响。",
    "settings.zh-0e5bc5c80c": "离开编辑器时自动保存并推送",
    "settings.zh-169c3176be": "窗口获得焦点时检查本地/远端",
    "settings.zh-35311db83d":
        "回到 Obsidian 时自动比较本地和远端，不一致就让你选推送 / 拉取 / 忽略。",
    "settings.zh-61af86d90a": "写完退回主界面就自动提交并推送到 GitHub。",
    "settings.zh-8ea879236f": "停止编辑多少秒后再保存，防止频繁提交。",
    "settings.zh-bafc83417b": "自动保存延迟（秒）",
};

export default ZH_CN_DICT;
