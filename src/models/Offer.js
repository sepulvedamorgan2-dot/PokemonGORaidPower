


export function Offer(data = {}) {
    this.id = data.id;
    this.status = data.status ?? 'Pending';
    this.title = data.title ?? 'My Trade Card';
    this.flyingOrRemote = data.flyingOrRemote ?? 'Cant Fly';
    //havelist
    this.offerCreatorReceives = data.offerCreatorReceives ?? []
    //wantlist
    this.cardCreatorReceives = data.cardCreatorReceives ?? []
    this.haveOptions = data.haveOptions ?? null
    this.wantOptions = data.wantOptions ?? null
    this.playerIdArray = data.playerIdArray ?? []
    this.cardCreator = data.cardCreator ?? null
    this.offerCreator = data.offerCreator ?? null
    this.toFirestore = function () {
        const offerCreatorReceives = [];
        for (const option of this.offerCreatorReceives) {
            offerCreatorReceives.push(option.toFirestore());
        }
        const cardCreatorReceives = [];
        for (const option of this.cardCreatorReceives) {
            cardCreatorReceives.push(option.toFirestore());
        }
        return {
            status: this.status,
            title: this.title,
            flyingOrRemote: this.flyingOrRemote,
            offerCreatorReceives: offerCreatorReceives,
            cardCreatorReceives: cardCreatorReceives,
            haveOptions: this.haveOptions,
            wantOptions: this.wantOptions,
            playerIdArray: this.playerIdArray,
            cardCreator: this.cardCreator,
            offerCreator: this.offerCreator
        };
    }
}

