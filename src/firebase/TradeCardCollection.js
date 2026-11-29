import {
    addDoc,
    collection,
    doc,
    getDoc,
    onSnapshot,
    setDoc,
    where,
    query,
    deleteDoc,
    getDocs,
    limit,
    and,
    or
} from "firebase/firestore";
import {UserCollection} from "@/firebase/UserCollection.js";
import {db} from "@/firebase/index.js";
import {TradeCard} from "@/models/TradeCard.js";
import cloneDeep from "lodash.clonedeep";
import {
    FLY_TOGGLE_IMAGE_DEFAULT,
    MIRROR_TOGGLE_IMAGE_DEFAULT,
    TRINKET_TOGGLE_IMAGE_DEFAULT
} from "@/models/ImageToggleArrays.js";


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
            where('status', '==', true),
            limit(20),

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

    static async getSearchQuerySnapshot(searchParams, resultsArray, ) {
        console.log(searchParams);
        resultsArray.splice(0, resultsArray.length);


        const [haveSnapshot, wantedSnapshot] = await Promise.all([
            getDocs(TradeCardCollection.getQueryWithSearchParams(searchParams, searchParams.haveList, 'allHaveImages')),
            getDocs(TradeCardCollection.getQueryWithSearchParams(searchParams, searchParams.wantedList, 'allWantImages'))
        ]);
        const combined = new Map()
        haveSnapshot.forEach(doc => {
            const tradeCard = new TradeCard(doc.data());
            tradeCard.id = doc.id;
            combined.set(tradeCard.id, tradeCard);
        });
        wantedSnapshot.forEach(doc => {
            const tradeCard = new TradeCard(doc.data());
            tradeCard.id = doc.id;
            combined.set(tradeCard.id, tradeCard);
        });

        for (const tradeCard of combined.values()) {
            resultsArray.push(tradeCard);
        }


        return resultsArray;
    }

    static getQueryWithSearchParams(searchParams, listToSearch, fieldPath) {
        console.log(listToSearch);
        return query(
            TradeCardCollection.getCollection(),
            and(
                where('status', '==', true),
                or(
                    where(fieldPath, 'array-contains-any', listToSearch.length > 0 ? Array.from(listToSearch) : [null]),
                    where('flyingOrRemote', 'in', searchParams.filters.canFly.firebaseArray),
                    where('wantOptions.trinketUsage', 'in', searchParams.filters.useTrinket.firebaseArray),
                    where('haveOptions.trinketUsage', 'in', searchParams.filters.useTrinket.firebaseArray),
                )
            ))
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
