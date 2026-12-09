import Item from "@/models/Item.js";

function Weapon({name, data}) {
    Item.call(this, name, data)
}

Weapon.prototype = Object.create(Item.prototype)
Weapon.prototype.constructor = Weapon

export default Weapon