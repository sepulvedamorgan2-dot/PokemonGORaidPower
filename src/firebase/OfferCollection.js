import {addDoc, collection, onSnapshot, query, where} from "firebase/firestore";
import {db} from "@/firebase/index.js";

class OfferCollection {
    static COLLECTION_NAME = 'offers';

    static getCollection() {
        return collection(db, OfferCollection.COLLECTION_NAME);
    }
    static userOnlyOffersQuery(user) {
        return query(OfferCollection.getCollection(),
            where('playerIdArray', "array-contains", user.uid),
            where('status', '==', true)
        );
    }
    static getUserOnlyOffersSnapshot(offerList, user) {
        return onSnapshot(OfferCollection.userOnlyOffersQuery(user), (snapshot) => {
            offerList.splice(0, offerList.length);
            snapshot.forEach(doc => {
                let offerToAdd = doc.data()
                offerToAdd.id = doc.id;
                offerList.push(offerToAdd);
            });
        });
    }
    static submitOffer(offer) {
        const offerCollectionRef = OfferCollection.getCollection();
        return addDoc(offerCollectionRef, offer.toFirestore());
    }

}