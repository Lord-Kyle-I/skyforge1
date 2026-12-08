import ItemEncoder from "@/models/ItemEncoder.js";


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
        // if(JSON.stringify(this.items) === JSON.stringify(ItemCollection.prototype.allItems.items)) {
        //     if(!localStorage.getItem(proto.constructor.name))  {
        //         const targetConstructorName = proto.constructor.name
        //         for (const item of this.items) {
        //             const itemConstructorName = Object.getPrototypeOf(item).constructor.name
        //             if (itemConstructorName === targetConstructorName) {
        //                 ret.push(item)
        //             }
        //         }
        //         localStorage.setItem(proto.constructor.name, JSON.stringify(ret))
        //         return ret
        //     }
        //     const items = JSON.parse(localStorage.getItem(proto.constructor.name))
        //     for(const item of items) {
        //         const new_item = new proto.constructor({item: item})
        //         ret.push(new_item)
        //     }
        //     return ret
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
