import ItemEncoder from "@/models/ItemEncoder.js";


export default function ItemCollection(items=[]) {
    this.items = []

    this.filterBy = async function(proto) {
        if (!Object.getPrototypeOf(this).allItems) {
            Object.getPrototypeOf(this).allItems = await ItemCollection.allItems()
        }
        if (!proto) {
            return Object.getPrototypeOf(this).allItems.items
        } else if(!ItemCollection.prototype[proto.constructor.name])  {
            const ret = []
            const targetConstructorName = proto.constructor.name
            for (const item of Object.getPrototypeOf(this).allItems.items) {
                const itemConstructorName = Object.getPrototypeOf(item).constructor.name
                if (itemConstructorName === targetConstructorName) {
                    ret.push(item)
                }
            }
            ItemCollection.prototype[proto.constructor.name] = ret
            return ret
        }
        return ItemCollection.prototype[proto.constructor.name]
    }


    this.add = function (item) {
        this.items.push(item)
    }

    this.delete = function (item) {
        const target = this.items.indexOf(item)
        this.items.splice(target, 1)
    }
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


if(!ItemCollection.prototype.allItems) {
    ItemCollection.prototype.allItems = await ItemCollection.allItems()
}
