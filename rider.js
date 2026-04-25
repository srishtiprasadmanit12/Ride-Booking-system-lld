class Rider{
    constructor(name,rating){
        this.name = name
        this.rating = rating
    }

    getRiderName(){
        return this.name
    }

    getRiderRating(){
        return this.rating
    }
}

module.exports = Rider