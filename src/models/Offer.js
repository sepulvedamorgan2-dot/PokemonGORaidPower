import {serverTimestamp} from "firebase/firestore";


export function Offer(data = {}) {
    this.id = data.id;
    this.status = data.status ?? 'Pending';

    this.playerIdArray = data.playerIdArray ?? []
    this.cardCreator = data.cardCreator ?? null
    this.offerCreator = data.offerCreator ?? null
    this.cardCreatorConfirmation = false
    this.offerCreatorConfirmation = false
    this.tradeCardId = data.tradeCardId ?? null
    this.title = data.title ?? 'My Trade Card';
    this.flyingOrRemote = data.flyingOrRemote ?? 'Cant Fly';
    this.dateCreated = data.dateCreated ?? null;
    this.lifetimeInMilliseconds = data.lifetimeInMilliseconds ?? ONE_WEEK_IN_MILLISECONDS; // 7 days in milliseconds
    this.offerCreatorReceives = data.offerCreatorReceives ?? []
    this.cardCreatorReceives = data.cardCreatorReceives ?? []
    this.haveOptions = data.haveOptions ?? null
    this.wantOptions = data.wantOptions ?? null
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
            tradeCardId: this.tradeCardId,
            offerCreatorConfirmation: this.offerCreatorConfirmation,
            cardCreatorConfirmation: this.cardCreatorConfirmation,
            lifetimeInMilliseconds: this.lifetimeInMilliseconds,
            dateCreated: this.dateCreated,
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
export const ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
export const ONE_WEEK_IN_MILLISECONDS = 7 * ONE_DAY_IN_MILLISECONDS;
export const ONE_MONTH_IN_MILLISECONDS = 30 * ONE_DAY_IN_MILLISECONDS;

