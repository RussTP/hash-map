export class HashMap {
    constructor() {
        this.load = 0.75;
        this.cap = 16;
        this.buckets = new Array(16);
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
       
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return hashCode % this.cap;
    }

    set(key, value) {
        const index = this.hash(key);
       
        if (this.buckets[index] === undefined) {
         this.buckets[index] = [{key: key, value: value}];
         return;

        } 
          for (let i = 0; i < this.buckets[index].length; i++) {
                if (this.buckets[index][i].key === key) {
                    this.buckets[index][i].value = value;
                    return;
                    }
                }
                this.buckets[index].push({key: key, value: value});
            }

            
    get(key) {
        const index = this.hash(key);
       
        if (this.buckets[index] === undefined) {
            return null;
    }
         for (let i = 0; i < this.buckets[index].length; i++) {
            if (this.buckets[index][i].key === key) {
            return this.buckets[index][i].value;
          
        }
    }
    return null;
    }

    has(key) {
        const index = this.hash(key);
        
        if (this.buckets[index] === undefined) {
            return false;
    }
        for (let i = 0; i < this.buckets[index].length; i++) {
            if (this.buckets[index][i].key === key) {
                return true;
            }
        }
        return false;

    }

    remove(key) {
        const index = this.hash(key);
       
        if (this.buckets[index] === undefined) {
            return false;
        }

        for (let i = 0; i < this.buckets[index].length; i++) {
            if (this.buckets[index][i].key === key) {
                this.buckets[index].splice(i, 1);
                return true;
            }
        }
        return false;

    }

    length() {
        let counter = 0;
       
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i] !== undefined) {
            counter += this.buckets[i].length;
            }
        }
        return counter;
    }

    clear() {
    this.buckets = new Array(16);
        
    }

    keys() {
        const arr = [];

        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i] !== undefined) {
                for (let j = 0; j < this.buckets[i].length; j++) {
                    arr.push(this.buckets[i][j].key);
                }
            }
        }
        return arr;

    }

    values() {
        const arr = [];

        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i] !== undefined) {
                for (let j = 0; j < this.buckets[i].length; j++) {
                    arr.push(this.buckets[i][j].value)
                }
            }
        }
        return arr;
    }

    entries() {
        const arr = [];
        
        for (let i = 0; i < this.buckets.length; i++) {
            if (this.buckets[i] !== undefined) {
                for (let j = 0; j < this.buckets[i].length; j++) {
                    arr.push([this.buckets[i][j].key, this.buckets[i][j].value]);
                }
            }
        }
        return arr;
    }   

}

