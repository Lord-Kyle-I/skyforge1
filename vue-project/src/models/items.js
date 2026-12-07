export function Item(name, data) {
    this.name =  name
    const keys = Object.keys(data)
    for(const key of keys) {
        this[key] = data[key]
    }
}

Item.isPerk = function(data) {
    return Object.keys(data)[0] === "requirements"
}

export function Weapon(name, data) {
    Item.call(this, name, data)
}

Weapon.prototype = Object.create(Item.prototype)
Weapon.prototype.constructor = Weapon

export function Armor(name, data) {
    Item.call(this, name, data)
}

Armor.prototype = Object.create(Item.prototype)
Armor.prototype.constructor = Armor

export function Perk(name, data) {
    Item.call(this, name, data)
}

Perk.prototype = Object.create(Item.prototype)
Perk.prototype.constructor = Perk

export function Spell(name, data) {
    if (!Item.isPerk(data)) {
        Item.call(this, name, data)
    }
}

Spell.prototype = Object.create(Item.prototype)
Spell.prototype.constructor = Spell

export function Conjuration(name, data) {
    Spell.call(this, name, data)
}

Conjuration.prototype = Object.create(Spell.prototype)
Conjuration.prototype.constructor = Conjuration

export function Destruction (name, data) {
    Spell.call(this, name, data)
}

Destruction.prototype = Object.create(Spell.prototype)
Destruction.prototype.constructor = Destruction

export function Illusion(name, data) {
    Spell.call(this, name, data)
}

Illusion.prototype = Object.create(Spell.prototype)
Illusion.prototype.constructor = Illusion

export function Alteration(name, data) {
    Spell.call(this, name, data)
}

Alteration.prototype = Object.create(Spell.prototype)
Alteration.prototype.constructor = Alteration