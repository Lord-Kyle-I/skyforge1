import Alteration from "@/models/Alteration.js";
import Armor from "@/models/Armor.js";
import Illusion from "@/models/Illusion.js";
import Weapon from "@/models/Weapon.js";
import Destruction from "@/models/Destruction.js";
import Conjuration from "@/models/Conjuration.js";
import Perk from "@/models/Perks.js";
import Item from "@/models/Item.js";

export default class ItemEncoder {
    static retrieve = function (categories, itemCollection) {
        for(const category of categories) {
            fetch(`src/data/${category}.json`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`File not found: Tried to look in src/data/${category}.json but couldn't find anything`)
                    }
                    return response.json()
                })
                .then(json => {
                    const keys = Object.keys(json)
                    for(const key of keys) {
                        if(category === 'illusion' || category === 'destruction' || category === 'conjuration' || category === 'alteration') {
                            if(!Item.isPerk(json[key])) {
                                itemCollection.add(ItemEncoder.rowToItem(key, json[key], category))
                            }
                        } else {
                            itemCollection.add(ItemEncoder.rowToItem(key, json[key], category))
                        }
                    }
                })
        }
        return itemCollection
    }

    static rowToItem = function(name, data, category) {
        switch (category) {
            case "weapons":
                return new Weapon(name, data)
            case "armor":
                return new Armor(name, data)
            case "alteration":
                return new Alteration(name, data)
            case "illusion":
                return new Illusion(name, data)
            case "destruction":
                return new Destruction(name, data)
            case "conjuration":
                return new Conjuration(name, data)
            case "perks":
                return new Perk(name, data)
            default:
                console.warn(`Unknown Category: Creating base item. Did you mean to make ${category} lowercase?`)
                return new Item(name, data)
        }
    }
}

