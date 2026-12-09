import ItemEncoder from "@/models/ItemEncoder.js";
import Weapon from "@/models/Weapon.js";
import Armor from "@/models/Armor.js";
import Spell from "@/models/Spell.js";
import Perk from "@/models/Perk.js";
import Item from "@/models/Item.js";


export default function ItemCollection(items=[]) {
    this.items = []

    this.filterBy = async function(proto) {
        const ret = []
        if (!proto) {
            return this.items
        }else {
            for (const item of this.items) {
                if (item instanceof proto.constructor) {
                    ret.push(item)
                }
            }
            return ret
        }
    }


    this.add = function (item) {
        this.items.push(item)
    }

    this.delete = function (item) {
        const target = this.items.indexOf(item)
        this.items.splice(target, 1)
    }

    this.clear = function() {
        this.items = []
    }
}

ItemCollection.prototype.size = function() {
    let count = 0
    for(const item of this.items) {
        if(item) {
            count++
        }
    }
    return count
}

ItemCollection.prototype.filledItems = function() {
    const ret = []
    for(const item of this.items) {
        if(item) {
            ret.push(item)
        }
    }
    return ret
}

ItemCollection.fromItemCollection = function(arr){
    const ret = new ItemCollection()
    console.log(arr)
    for(let i = 0; i < arr.length; i++) {
        const parse = JSON.parse(arr[i])
        const name = parse.name
        delete parse.name
        ret.add(new Item(name, parse))
    }
    return ret
}




ItemCollection.allItems = async function() {
    const categories = [
        "weapons",
        "armor",
        "perks",
        "illusion",
        "alteration",
        "destruction",
        "conjuration"
    ]
    return await ItemEncoder.retrieve(categories, new ItemCollection())
}


if(!ItemCollection.prototype.loaded) {
    ItemCollection.prototype.allItems = await ItemCollection.allItems()
    ItemCollection.prototype.allItems.weapons = await ItemCollection.prototype.allItems.filterBy(Weapon.prototype)
    ItemCollection.prototype.allItems.armor = await ItemCollection.prototype.allItems.filterBy(Armor.prototype)
    ItemCollection.prototype.allItems.spells = await ItemCollection.prototype.allItems.filterBy(Spell.prototype)
    ItemCollection.prototype.allItems.perks = await ItemCollection.prototype.allItems.filterBy(Perk.prototype)
    ItemCollection.prototype.loaded = true
}
