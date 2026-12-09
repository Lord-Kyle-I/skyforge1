import Item from "@/models/Item.js";

function Armor({name, data}) {
    Item.call(this, name, data)
}

Armor.prototype = Object.create(Item.prototype)
Armor.prototype.constructor = Armor

export default Armor