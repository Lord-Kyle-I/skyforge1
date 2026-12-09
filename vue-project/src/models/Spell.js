import Item from "@/models/Item.js";

function Spell({name, data}) {
    if (!Item.isPerk(data)) {
        Item.call(this, name, data)
    }
}

Spell.prototype = Object.create(Item.prototype)
Spell.prototype.constructor = Spell

export default Spell