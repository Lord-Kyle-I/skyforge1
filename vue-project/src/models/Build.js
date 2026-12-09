import ItemCollection from "@/models/ItemCollection.js";

export default function Build(name, level, stamina, health, magicka, inventory, perks) {
    this.inventory = inventory ?? new ItemCollection(new Array(6))
    this.perks = perks ?? new ItemCollection()
    this.name = name ?? ''
    this.level = level ?? 1
    this.stamina = stamina ?? 100
    this.health = health ?? 100
    this.magicka = magicka ?? 100


    this.toFirestore = function() {
        const inventory = this.inventory.filledItems()
        const perks = this.perks.filledItems()
        const perkNames = []
        const inventoryNames = []
        perks.forEach(p => perkNames.push(JSON.stringify(p)))
        inventory.forEach(i => inventoryNames.push(JSON.stringify(i)))
        return {
            inventory: inventoryNames,
            perks: perkNames,
            name: this.name,
            level: this.level,
            stamina: this.stamina,
            health: this.health,
            magicka: this.magicka
        }
    }

}

Build.collectionName = 'BuildCollection'

Build.fromFirestore = function(snapshot, options) {
    const data = snapshot.data(options)
    const build = new Build(data.name, data.level, data.stamina, data.health, data.magicka, ItemCollection.fromItemCollection(data.inventory),
        ItemCollection.fromItemCollection(data.perks))

    build.id = snapshot.id
    build._path = snapshot.ref.path

    return build
}
