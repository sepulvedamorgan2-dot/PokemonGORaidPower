import {db} from "@/firebase/index.js";
import {collection, doc, getDoc, onSnapshot, setDoc} from "firebase/firestore";
import {User} from "@/models/User.js";
import cloneDeep from "lodash.clonedeep";
import {OfferCollection} from "@/firebase/OfferCollection.js";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";

export class UserCollection {
    static collectionName = 'users';

    static getUserCollection() {
        return collection(db, UserCollection.collectionName);
    };


    static getUserDoc(uid) {
        return doc(UserCollection.getUserCollection(), uid);
    };

    static async setUser(user) {
        const userDocRef = UserCollection.getUserDoc(user.uid);
        return setDoc(userDocRef, user.toFireStore());
    }

    static async getUser(uid) {
        const userDocRef = UserCollection.getUserDoc(uid);
        const userDocSnap = await getDoc(userDocRef.withConverter(User));
        return userDocSnap.data()
    };

    static syncUser(uid, user) {
        const userDocRef = UserCollection.getUserDoc(uid);
        onSnapshot(userDocRef.withConverter(User), doc => {
            Object.assign(user, doc.data());

        });
    }

    static async handleDeletionOfSocials(user) {
        const base = user.toFireStore()
        base.socialMedia.discord = '';
        base.socialMedia.reddit = '';

        await UserCollection.updateUser(new User(cloneDeep(base)))
        const offerList = await OfferCollection.getUserOnlyOffersOnce(user);
        const tradecardList = {items: []}
        tradecardList.items = await TradeCardCollection.getUserTradeCardsOnce(user.toFireStore())
        const filteredTradeCards = tradecardList.items.filter(tradeCard => tradeCard.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION || tradeCard.status === TradeCardCollection.CARD_STATUS_ACTIVE)
        await Promise.all(
            filteredTradeCards.map((tradeCard) =>
                TradeCardCollection.setTradeCardStatus(tradeCard, TradeCardCollection.CARD_STATUS_UNLISTED),

            )
        );

        await Promise.all(
            offerList.map((offer) =>

                (offer.status === OfferCollection.PENDING_STATUS) ? OfferCollection.setOfferCanceled(offer) : Promise.resolve(),
            )
        )
        return true
    }



    static async updateUser(user) {
        const userDocRef = UserCollection.getUserDoc(user.uid);
        await setDoc(userDocRef, user.toFireStore(), {merge: true})
        const offers = await OfferCollection.getUserOnlyOffersOnce(user)
        await Promise.all(
            offers.map(offer => OfferCollection.updateUserInfo(offer, user))
        )
        const tradeCardList = {items: []}
        tradeCardList.items = await TradeCardCollection.getUserTradeCardsOnce(user.toFireStore())
        console.log(tradeCardList.items)
        await Promise.all(
            tradeCardList.items.map(tradeCard => TradeCardCollection.updateUserInfo(tradeCard, user))
        )
        return true

    }

}