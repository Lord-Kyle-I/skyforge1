import NavButton from "@/models/NavButton.js";
import {mdiAccount, mdiAccountGroup, mdiHammer, mdiHome, mdiListBoxOutline, mdiMagnify} from "@mdi/js";

const aliasMap = {
    search: mdiMagnify,
    profile: mdiAccount,
    items: mdiListBoxOutline,
    home: mdiHome,
    hammer: mdiHammer,
    community: mdiAccountGroup
}

export default function getNavButtons() {
    return [
        new NavButton("Items", aliasMap.items, "items"),
        new NavButton("Home", aliasMap.home, "home"),
        new NavButton("Builder", aliasMap.hammer, "builder"),
        new NavButton("Community", aliasMap.community, "community"),
        new NavButton("Profile", aliasMap.profile, "profile"),
    ]
}

