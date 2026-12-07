function Item(name, data) {
    this.name =  name
    const keys = Object.keys(data)
    for(const key of keys) {
        if (!key.includes('id') && !key.includes('handed') && !key.includes('notes')
            && !key.includes('code')) {
            if (data[key] == null) {
                this[key] = '-'
            } else {
                console.log(data[key])
                if (typeof data[key] != "string" || !isNaN(parseInt(data[key].at(0), 10))) {
                    if (!Object.getPrototypeOf(this).numberKeyList) {
                        Object.getPrototypeOf(this).numberKeyList = []
                        Object.getPrototypeOf(this).numberKeyList.push(key)
                    } else {
                        Object.getPrototypeOf(this).numberKeyList.push(key)
                    }
                }
                this[key] = data[key]
            }
        }
    }
}

Item.isPerk = function(data) {
    return Object.keys(data)[0] === "requirements"
}


if(!Item.prototype.get) {
    /**
     * Returns a number if the specified key is included in the numberKeyList if the value is parsable and a -1 if it is not.
     * Otherwise, get() returns the value at the key. If the key is not in the object, it will return a hyphen.
     * @param key
     */
   Item.prototype.get = function(key) {
        if(Object.getPrototypeOf(this).numberKeyList.includes(key)) {
            const num = parseInt(this[key], 10)
            if(isNaN(num)) {
                return -1
            }
            return num
        } else {
            const str = this[key]
            if(str == null) {
                return '-'
            }
            return str
        }
    }
}


export default Item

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