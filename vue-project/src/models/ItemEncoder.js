import Alteration from "@/models/Alteration.js";
import Armor from "@/models/Armor.js";
import Illusion from "@/models/Illusion.js";
import Weapon from "@/models/Weapon.js";
import Destruction from "@/models/Destruction.js";
import Conjuration from "@/models/Conjuration.js";
import Perk from "@/models/Perk.js";
import Item from "@/models/Item.js";
import.meta.env.BASE_URL

export default class ItemEncoder {
    static retrieve = async function (categories, itemCollection) {
        for(const category of categories) {
            const items = await ItemEncoder.retrieveCategory(category)
            for(let i = 0; i < items.length; i++) {
                itemCollection.add(items[i])
            }
        }
        return itemCollection
    }

    static retrieveCategory = function(category) {
        return fetch(`${import.meta.env.BASE_URL}data/${category}.json`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`File not found: Tried to look in "data/${category}.json but couldn't find anything`)
                }
                return response.json()
            })
            .then(json => {
                const items = []
                const keys = Object.keys(json)
                for(const key of keys) {
                    if(category === 'illusion' || category === 'destruction' || category === 'conjuration' || category === 'alteration') {
                        if(!Item.isPerk(json[key])) {
                            items.push(ItemEncoder.rowToItem(key, json[key], category))
                        }
                    } else {
                        items.push(ItemEncoder.rowToItem(key, json[key], category))
                    }
                }
                return items
            })
    }

    static rowToItem = function(name, data, category) {
        switch (category) {
            case "weapons":
                return new Weapon({name: name, data: data})
            case "armor":
                return new Armor({name: name, data: data})
            case "alteration":
                return new Alteration({name: name, data: data})
            case "illusion":
                return new Illusion({name: name, data: data})
            case "destruction":
                return new Destruction({name: name, data: data})
            case "conjuration":
                return new Conjuration({name: name, data: data})
            case "perks":
                return new Perk({name: name, data: data})
            default:
                console.warn(`Unknown Category: Creating base item. Did you mean to make ${category} lowercase?`)
                return new Item(name, data)
        }
    }
}

