import NavButton from "@/models/NavButton.js";
import {mdiAccount, mdiHome, mdiListBoxOutline, mdiMagnify} from "@mdi/js";

const aliasMap = {
    search: mdiMagnify,
    profile: mdiAccount,
    items: mdiListBoxOutline,
    home: mdiHome
}

export default function getNavButtons() {
    return [
        new NavButton("Profile", aliasMap.profile, "profile"),
        new NavButton("Items", aliasMap.items, "items"),
        new NavButton("Home", aliasMap.home, "home")
    ]
}

