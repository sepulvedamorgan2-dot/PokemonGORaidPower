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
    or, orderBy, serverTimestamp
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

    static getCollection() {
        return collection(db, TradeCardCollection.collectionName);
    }

    static getUsersTradeCardsQuery(user) {
        return query(TradeCardCollection.getCollection(), where('ownerUid', '==', user.uid));
    }
    static updateUserInfo(tradeCard, user) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        if (tradeCard.ownerUid === user.uid) {
            return setDoc(tradeCardDocRef, {owner: user.toFireStore()}, {merge: true});
        }else {
            return Promise.resolve();
        }
    }
    static getRecentAppTradeCardsQuery() {
        return query(TradeCardCollection.getCollection(),
            where('status', '==', TradeCardCollection.CARD_STATUS_ACTIVE),
            limit(30),
            orderBy('lastEdited', 'desc'),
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
        console.log(searchParams);
        resultsArray.splice(0, resultsArray.length);

        const haveItems = searchParams.haveList ? Array.from(searchParams.haveList) : [];
        const wantedItems = searchParams.wantedList ? Array.from(searchParams.wantedList) : [];

        const queries = [];

        if (haveItems.length > 0) {
            queries.push(
                getDocs(TradeCardCollection.getQueryWithSearchParams(searchParams, haveItems, 'allWantImages'))
            );
        }

        if (wantedItems.length > 0) {
            queries.push(
                getDocs(TradeCardCollection.getQueryWithSearchParams(searchParams, wantedItems, 'allHaveImages'))
            );
        }

        // Both lists are empty: run a single collection query with only the active filters
        if (haveItems.length === 0 && wantedItems.length === 0) {
            queries.push(
                getDocs(TradeCardCollection.getQueryWithSearchParams(searchParams, [], null))
            );
        }

        const snapshots = await Promise.all(queries);
        const combined = new Map();

        for (const snapshot of snapshots) {
            snapshot.forEach(doc => {
                const tradeCard = new TradeCard(doc.data());
                tradeCard.id = doc.id;
                combined.set(tradeCard.id, tradeCard);
            });
        }

        for (const tradeCard of combined.values()) {
            resultsArray.push(tradeCard);
        }

        return resultsArray;
    }

    static getQueryWithSearchParams(searchParams, listToSearch, fieldPath) {
        const filters = [

            where('status', '==', TradeCardCollection.CARD_STATUS_ACTIVE),
        ];

        const items = listToSearch ? Array.from(listToSearch) : [];
        if (items.length > 0 && fieldPath) {
            filters.push(where(fieldPath, 'array-contains-any', items.slice(0, 30)));
        }

        const canFlyString = searchParams.filters.canFly?.firebaseArray ?? null;
        if (searchParams.filters.canFly.firebaseArray !== FLY_TOGGLE_IMAGE_DEFAULT.firebaseArray) {
            filters.push(where('flyingOrRemote', '==', canFlyString));
        }
        // const user = searchParams?.user;
        // if (user) {
        //     filters.push(where('ownerUid', '!=', user.uid));
        // }

        const isTrinketString = searchParams.filters.useTrinket?.firebaseArray ?? null;
        if (searchParams.filters.useTrinket.firebaseArray !== TRINKET_TOGGLE_IMAGE_DEFAULT.firebaseArray) {
            filters.push(
                or(
                    where('wantOptions.trinketUsage.selected', '==', isTrinketString),
                    where('haveOptions.trinketUsage.selected', '==', isTrinketString)
                )
            );

        }

        const isMirrorString = searchParams.filters.isMirror?.firebaseArray ?? null;
        if (searchParams.filters.isMirror.firebaseArray !== MIRROR_TOGGLE_IMAGE_DEFAULT.firebaseArray) {
            filters.push(where('wantOptions.mirrorTrades.selected', '==', isMirrorString));
        }

        console.log("Filters applied: ", filters);
        return query(
            TradeCardCollection.getCollection(),
            and(...filters)
        );
    }

    static async getUserTradeCardsOnce(user) {
        const snapshot = await getDocs(TradeCardCollection.getUsersTradeCardsQuery(user));
        return snapshot.docs.map(doc => ({
            ...doc.data(),
            id: doc.id,
        }));
    }

    static async syncTradeCards(tradecardList, user) {
        return new Promise((resolve,reject) => {onSnapshot(TradeCardCollection.getUsersTradeCardsQuery(user), (snapshot) => {
            tradecardList.items.splice(0, tradecardList.items.length);
            snapshot.forEach(doc => {
                let tradeCardToAdd = doc.data()
                tradeCardToAdd.id = doc.id;
                tradecardList.items.push(new TradeCard(tradeCardToAdd));
            });
            resolve();
        });})
    }

    static getTradeCardDoc(tradeCard) {
        return doc(TradeCardCollection.getCollection(), tradeCard.id);
    }

    static deleteTradeCard(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return deleteDoc(tradeCardDocRef);
    }

    static addTradeCard(tradeCard) {
        const tradeCardCollectionRef = TradeCardCollection.getCollection();
        return addDoc(tradeCardCollectionRef, tradeCard.toFirestore());
    }
    static CARD_STATUS_UNLISTED = 'Unlisted';
    static CARD_STATUS_ACTIVE = 'Listed';
    static CARD_STATUS_REQUIRES_ACTION = 'Needs Review';

    static pushTradeCardToTop(tradeCard) {
        if (!tradeCard.lastEdited) return false;
        const date = tradeCard.lastEdited.toDate().toDateString();
        const today = new Date().toDateString();
        if (date === today) {
            return new Promise((resolve) => resolve(false));
        }
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return setDoc(tradeCardDocRef, {lastEdited: serverTimestamp()}, {merge: true});
    }

    static setTradeCardStatus(tradeCard, status) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return setDoc(tradeCardDocRef, {status: status}, {merge: true});
    }

    static updateTradeCard(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return setDoc(tradeCardDocRef, tradeCard.toFirestore());
    }

}
