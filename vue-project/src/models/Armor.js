import Item from "@/models/Item.js";

function Armor({name, data, item=null}) {
    Item.call(this, name, data, item)
}

Armor.prototype = Object.create(Item.prototype)
Armor.prototype.constructor = Armor

export default Armor