import Item from "@/models/Item.js";

function Perk({name, data}) {
    Item.call(this, name, data)
}

Perk.prototype = Object.create(Item.prototype)
Perk.prototype.constructor = Perk

export default Perk