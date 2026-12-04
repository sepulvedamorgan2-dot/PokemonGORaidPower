import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc, getDocs,
    onSnapshot,
    query,
    serverTimestamp,
    setDoc,
    where
} from "firebase/firestore";
import {db} from "@/firebase/index.js";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";

export class OfferCollection {
    static PENDING_STATUS = 'Pending';
    static EXPIRED_STATUS = 'Expired';
    static COLLECTION_NAME = 'offers';
    static DECLINED_STATUS = 'Declined';
    static CANCELED_STATUS = 'Canceled';
    static ACCEPTED_STATUS = 'Accepted';
    static COMPLETED_STATUS = 'Completed';
    static PENDING_BOTH_CONFIRMATIONS_STATUS = 'Pending Both User Confirmations';
    static PENDING_CARD_CREATOR_CONFIRMATION_STATUS = 'Pending Card Creator Confirmation';
    static PENDING_OFFER_CREATOR_CONFIRMATION_STATUS = 'Pending Offer Creator Confirmation';

    static getCollection() {
        return collection(db, OfferCollection.COLLECTION_NAME);
    }
    static userOnlyOffersQuery(user) {
        return query(OfferCollection.getCollection(),
            where('playerIdArray', "array-contains", user.uid),
        );
    }
    static updateUserInfo(offer, user) {
        const offerDocRef = OfferCollection.getDocument(offer);
        if (offer.offerCreator.uid === user.uid) {
            return setDoc(offerDocRef, {offerCreator: user.toFireStore()}, {merge: true});
        } else if (offer.cardCreator.uid === user.uid) {
            return setDoc(offerDocRef, {cardCreator: user.toFireStore()}, {merge: true});
        }
    }
    static getDocument(offer) {
        return doc(OfferCollection.getCollection(), offer.id);
    }
    static setOfferDeclined(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: OfferCollection.DECLINED_STATUS}, {merge: true});
    }
    static setOfferCanceled(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: OfferCollection.CANCELED_STATUS}, {merge: true});
    }
    static setOfferExpired(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: OfferCollection.EXPIRED_STATUS}, {merge: true});
    }
    static setOfferAccepted(offer) {
        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {status: OfferCollection.ACCEPTED_STATUS}, {merge: true});
    }
    static setOfferCompleted(offer, user) {
        let offerCreatorConfirmation = Boolean(offer.offerCreatorConfirmation);
        let cardCreatorConfirmation = Boolean(offer.cardCreatorConfirmation);
        console.log(user)
        if (offer.offerCreator.uid === user.uid) {
            offerCreatorConfirmation = true
        }
        if (offer.cardCreator.uid === user.uid) {
            cardCreatorConfirmation = true
            TradeCardCollection.setTradeCardStatus({id:offer.tradeCardId}, TradeCardCollection.CARD_STATUS_REQUIRES_ACTION)
        }

        let status = OfferCollection.PENDING_BOTH_CONFIRMATIONS_STATUS

        if (offerCreatorConfirmation && cardCreatorConfirmation) {
            status = OfferCollection.COMPLETED_STATUS
        } else if(offerCreatorConfirmation){
            status = OfferCollection.PENDING_CARD_CREATOR_CONFIRMATION_STATUS
        } else if (cardCreatorConfirmation) {
            status = OfferCollection.PENDING_OFFER_CREATOR_CONFIRMATION_STATUS
        }


        const offerDocRef = OfferCollection.getDocument(offer);
        return setDoc(offerDocRef, {
            status: status,
            offerCreatorConfirmation: offerCreatorConfirmation,
            cardCreatorConfirmation: cardCreatorConfirmation}, {merge: true});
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
    static async getUserOnlyOffersOnce(user) {
        const snapshot = await getDocs(OfferCollection.userOnlyOffersQuery(user.toFireStore()));
        return snapshot.docs.map(doc => ({
            ...doc.data(),
            id: doc.id,
        }));
    }
    static submitOffer(offer) {
        const offerCollectionRef = OfferCollection.getCollection();
        return addDoc(offerCollectionRef, offer.toFirestore());
    }

}