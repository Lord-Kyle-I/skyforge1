import {mdiAccount, mdiHome, mdiListBoxOutline, mdiMagnify} from "@mdi/js";

export default function IconAliases(alias) {
    const aliases = {
        search: mdiMagnify,
        profile: mdiAccount,
        items: mdiListBoxOutline,
        home: mdiHome
    }
    if(!alias) {
        return aliases
    } else {
        return aliases[alias]
    }
}