import {addDoc, collection, doc, getDoc, onSnapshot, setDoc, where, query, deleteDoc} from "firebase/firestore";
import {UserCollection} from "@/firebase/UserCollection.js";
import {db} from "@/firebase/index.js";
import {TradeCard} from "@/models/TradeCard.js";
import cloneDeep from "lodash.clonedeep";

export class TradeCardCollection {
    static collectionName = 'tradeCards';
    static wantedCollectionName = 'wantedList';
    static haveCollectionName = 'haveList';

    static getCollection() {
        return collection(db, TradeCardCollection.collectionName);
    }
    static getUsersTradeCardsQuery(user) {
        return query(TradeCardCollection.getCollection(), where('ownerUid', '==', user.uid));
    }

    static getRecentAppTradeCardsQuery() {
        return query(TradeCardCollection.getCollection(),
            where('status', '==', true)
            // where('ownerUid', '!=', user.uid)

            );
    }
    static async getRecentAppTradeCardsSnapshot(resultsArray) {
        return onSnapshot(TradeCardCollection.getRecentAppTradeCardsQuery(), (snapshot) => {
            resultsArray.splice(0, resultsArray.length);
            snapshot.forEach(doc => {
                let tradeCardToAdd = doc.data()
                tradeCardToAdd.id = doc.id;
                resultsArray.push(new TradeCard(tradeCardToAdd));
            });
        });
    }
    static async getSearchQuerySnapshot(searchParams, resultsArray) {
        return onSnapshot(TradeCardCollection.getQueryWithSearchParams(searchParams), (snapshot) => {
            resultsArray.splice(0, resultsArray.length);
            snapshot.forEach(doc => {
                let tradeCardToAdd = doc.data()
                tradeCardToAdd.id = doc.id;
                resultsArray.push(new TradeCard(tradeCardToAdd));
            });
        });
    }

    static getQueryWithSearchParams(searchParams) {
        console.log(searchParams.haveList);
        return query(TradeCardCollection.getCollection(),
            where('allHaveImages', 'array-contains-any', searchParams.haveList),);
    }


    static syncTradeCards(tradecardList, user) {
        return onSnapshot(TradeCardCollection.getUsersTradeCardsQuery(user), (snapshot) => {
            tradecardList.items.splice(0, tradecardList.items.length);
            snapshot.forEach(doc => {
                let tradeCardToAdd = doc.data()
                tradeCardToAdd.id = doc.id;
                tradecardList.items.push(new TradeCard(tradeCardToAdd));
            });

        });
    }
    static getTradeCardDoc(tradeCard) {
        return doc(TradeCardCollection.getCollection(), tradeCard.id);
    }
    static deleteTradeCard(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return deleteDoc(tradeCardDocRef);
    }
    static addTradeCard(tradeCard, user) {
        console.log(tradeCard)
        tradeCard.ownerUid = user.uid;
        const tradeCardCollectionRef = TradeCardCollection.getCollection();
        return addDoc(tradeCardCollectionRef, tradeCard.toFirestore());
    }
    static updateTradeCard(tradeCard) {

        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return setDoc(tradeCardDocRef, tradeCard.toFirestore());
    }

}
