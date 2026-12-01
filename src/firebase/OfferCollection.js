import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    onSnapshot,
    query,
    serverTimestamp,
    setDoc,
    where
} from "firebase/firestore";
import {db} from "@/firebase/index.js";

export class OfferCollection {
    static COLLECTION_NAME = 'offers';

    static getCollection() {
        return collection(db, OfferCollection.COLLECTION_NAME);
    }
    static userOnlyOffersQuery(user) {
        return query(OfferCollection.getCollection(),
            where('playerIdArray', "array-contains", user.uid),

        );
    }
    static getDocument(offer) {
        return doc(OfferCollection.getCollection(), offer.id);
    }
    static setOfferDeclined(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: 'Declined'}, {merge: true});
    }
    static setOfferPending(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: 'Pending'}, {merge: true});
    }
    static setOfferAccepted(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: 'Accepted'}, {merge: true});
    }
    static setOfferCompleted(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: 'Completed'}, {merge: true});
    }
    static deleteOffer(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return deleteDoc(offerDocRef);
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
        console.log(offer)
        offer.dateCreated = serverTimestamp()
        const offerCollectionRef = OfferCollection.getCollection();
        return addDoc(offerCollectionRef, offer.toFirestore());
    }

}