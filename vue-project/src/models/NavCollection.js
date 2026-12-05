import NavButton from "@/models/NavButton.js";
import { MDIIcon } from "@/models/MDIIcon.js";

export default function NavCollection(username='') {
    this.navButtons = {
        "profileButton": new NavButton("Profile", MDIIcon.PROFILE, "profile", { username }),
        "itemsButton": new NavButton("Items", MDIIcon.ITEMS, "items", { }),
        "homeButton": new NavButton("Home", MDIIcon.HOME, "home", { })
    }

    /**
     * Pass in any number of buttons and return them as a list
     * @param buttons
     * @returns {*[]}
     */
    this.getSpecificButtons = function(...buttons) {
        let ret = []
        for(const btn of buttons) {
            ret.push(btn)
        }
        return ret
    }
}