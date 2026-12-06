import NavButton from "@/models/NavButton.js";
import IconAliases from "@/models/IconAliases.js";

export default function NavCollection(username='') {
    this.navButtons = {
        "profileButton": new NavButton("Profile", IconAliases("profile"), "profile", { username }),
        "itemsButton": new NavButton("Items", IconAliases("items"), "items", { }),
        "homeButton": new NavButton("Home", IconAliases("home"), "home", { })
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