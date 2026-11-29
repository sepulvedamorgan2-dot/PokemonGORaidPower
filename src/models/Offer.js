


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
}
Offer.toFirestore = function (offer) {
    return {
        status: offer.status,
        title: offer.title,
        flyingOrRemote: offer.flyingOrRemote,
        offerCreatorReceives: offer.offerCreatorReceives,
        cardCreatorReceives: offer.cardCreatorReceives,
        haveOptions: offer.haveOptions,
        wantOptions: offer.wantOptions,
        playerIdArray: offer.playerIdArray,
        cardCreator: offer.cardCreator,
        offerCreator: offer.offerCreator
    };
}
