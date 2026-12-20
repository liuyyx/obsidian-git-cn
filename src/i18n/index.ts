/**
 * 轻量 i18n：不引第三方库。
 *   t("settings.commitMessage.name")        查表，缺失时回退英文
 *   t("notice.pulled", { n: 3 })            支持 {n} 占位符
 * 语言来源：设置里的 language，或跟随 Obsidian 界面语言（moment.locale）。
 */
import en from "./en";
import zhCn from "./zh-cn";

export type Lang = "en" | "zh-cn" | "zh-tw";

const DICTS: Record<Lang, Record<string, string>> = {
    en,
    "zh-cn": zhCn,
    "zh-tw": {},
};

let current: Lang = "en";

export function setLang(lang: Lang) {
    current = lang;
}

export function getLang(): Lang {
    return current;
}

/** 从 Obsidian 界面语言猜一个默认值 */
export function detectLang(obsidianLocale: string): Lang {
    const l = (obsidianLocale || "").toLowerCase();
    if (l.startsWith("zh-tw") || l.startsWith("zh-hk") || l.includes("hant")) {
        return "zh-tw";
    }
    if (l.startsWith("zh")) return "zh-cn";
    return "en";
}

export function registerDict(lang: Lang, dict: Record<string, string>) {
    Object.assign(DICTS[lang], dict);
}

export function t(key: string, vars?: Record<string, string | number>): string {
    let s = DICTS[current][key] ?? DICTS.en[key] ?? key;
    if (vars) {
        for (const [k, v] of Object.entries(vars)) {
            s = s.split(`{${k}}`).join(String(v));
        }
    }
    return s;
}
