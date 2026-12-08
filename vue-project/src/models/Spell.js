import Item from "@/models/Item.js";

function Spell({name, data, item}) {
    if(data) {
        if (!Item.isPerk(data)) {
            Item.call(this, name, data, item)
        }
    }
    Item.call(this, name, data, item)
}

Spell.prototype = Object.create(Item.prototype)
Spell.prototype.constructor = Spell

export default Spell