import {addDoc, collection, doc, getDoc, onSnapshot, setDoc, where, query, deleteDoc} from "firebase/firestore";
import {UserCollection} from "@/firebase/UserCollection.js";
import {db} from "@/firebase/index.js";
import {TradeCard} from "@/models/TradeCard.js";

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
    getSingleTradeCard(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return getDoc(tradeCardDocRef).then((docSnap) => {
            if (docSnap.exists()) {
                return docSnap.data();
            } else {
                console.log("No such document!");
                return null;
            }
        }).catch((error) => {
            console.error("Error getting document:", error);
            return null;
        });
    }

}
