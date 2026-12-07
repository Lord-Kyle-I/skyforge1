import ItemEncoder from "@/models/ItemEncoder.js";

export default function ItemCollection(items=[]) {
    this.items = items


    this.filterBy = function(prototype=null) {
        if(!prototype) {
            return items
        }
        let ret = []
        const targetConstructorName = prototype.constructor.name
        for(const item in items) {
            const itemConstructorName = item.prototype.constructor.name
            if(itemConstructorName === targetConstructorName) {
                ret.push(item)
            }
        }
        return ret
    }

    this.add = function(item) {
        this.items.push(item)
    }

    this.delete = function(item) {
        const target = this.items.indexOf(item)
        this.items.splice(target, 1)
    }
}

if(!ItemCollection.prototype.allItems) {
    const categories = [
        "weapons",
        "armor",
        "perks",
        "illusion",
        "alteration",
        "destruction",
        "conjuration"
    ]

    ItemCollection.prototype.allItems = ItemEncoder.retrieve(categories, new ItemCollection())

    console.log(ItemCollection.prototype.allItems)
}
