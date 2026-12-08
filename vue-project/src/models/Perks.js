import Item from "@/models/Item.js";

function Perk({name, data, item}) {
    Item.call(this, name, data, item)
}

Perk.prototype = Object.create(Item.prototype)
Perk.prototype.constructor = Perk

export default Perk