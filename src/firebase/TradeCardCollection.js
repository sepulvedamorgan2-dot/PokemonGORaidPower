import {addDoc, collection, doc, setDoc, where} from "firebase/firestore";
import {UserCollection} from "@/firebase/UserCollection.js";
import {db} from "@/firebase/index.js";

export class TradeCardCollection {
    static collectionName = 'tradeCards';

    static getCollection() {
        return collection(db, TradeCardCollection.collectionName);
    }
    static getUsersTradeCardsQuery(user) {
        return query(TradeCardCollection.getCollection(), where('ownerUid', '==', user.uid));
    }
    static addTradeCard(tradeCard) {
        const tradeCardCollectionRef = TradeCardCollection.getCollection();
        return addDoc(tradeCardCollectionRef, tradeCard.toFirestore());
    }
    static updateTradeCard(tradeCard) {
        const tradeCardDocRef = doc(TradeCardCollection.getCollection(), tradeCard.id);
        return setDoc(tradeCardDocRef, tradeCard.toFirestore());
    }
}
