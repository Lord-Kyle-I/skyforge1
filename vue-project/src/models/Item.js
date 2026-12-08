function Item(name, data, item=null) {
    if(item == null) {
        this.name =  name
        const keys = Object.keys(data)
        for(const key of keys) {
            if (data[key] == null || (typeof data[key] == "string" && data[key].includes('?') && data[key].includes('*'))) {
                this[key] = '-'
            } else {
                if (typeof data[key] != "string" || !isNaN(parseInt(data[key].at(0), 10)) && key !== 'description') {
                    if (!this.constructor.numberKeyList) {
                        this.constructor.numberKeyList = []
                        this.constructor.numberKeyList.push(key)
                    } else {
                        if(!this.constructor.numberKeyList.includes(key)) {
                            this.constructor.numberKeyList.push(key)
                        }
                    }
                }
                this[key] = data[key]
            }
        }
    } //else {
    //     const keys = Object.keys(item)
    //     for(const key of keys) {
    //         console.log(item[key])
    //         this[key] = item[key]
    //     }
    // }
}

Item.isPerk = function(data) {
    return Object.keys(data)[0] === "requirements"
}


/**
 * Returns a number if the specified key is included in the numberKeyList if the value is parsable and a -1 if it is not.
 * Otherwise, get() returns the value at the key. If the key is not in the object, it will return a hyphen.
 * @param key
 */
Item.prototype.get = function(key) {
    if(this.constructor.numberKeyList.includes(key)) {
        const num = parseFloat(this[key])
        if(isNaN(num)) {
            return '-'
        }
        return num
    } else {
        if(!this[key]) {
            return '-'
        }
        return this[key]
    }
}


export default Item














