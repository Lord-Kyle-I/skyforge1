import Item from "@/models/Item.js";

function Weapon({name, data, item}) {
    Item.call(this, name, data, item)
}

Weapon.prototype = Object.create(Item.prototype)
Weapon.prototype.constructor = Weapon

export default Weapon