import {addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, setDoc} from "firebase/firestore";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";

export class TradeCardListsCollection {
    static wantedCollectionName = 'wantedList';
    static haveCollectionName = 'haveList';

    static getWantedCollection(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return collection(tradeCardDocRef, TradeCardListsCollection.wantedCollectionName);
    }

    static getHaveCollection(tradeCard) {
        const tradeCardDocRef = TradeCardCollection.getTradeCardDoc(tradeCard);
        return collection(tradeCardDocRef, TradeCardListsCollection.haveCollectionName);
    }

    static setTradeCardLists(tradeCard, tradeCardDocRef) {
        const wantedCollectionRef = collection(tradeCardDocRef, TradeCardListsCollection.wantedCollectionName);
        const haveCollectionRef = collection(tradeCardDocRef, TradeCardListsCollection.haveCollectionName);
        // Set the wanted and have lists in the trade card document
        return Promise.all([
            tradeCard.wantList.items.map((pokemon) => addDoc(wantedCollectionRef, pokemon.toFirestore())),
            tradeCard.haveList.items.map((pokemon) => addDoc(haveCollectionRef, pokemon.toFirestore()))
        ]).catch((error) => {
            console.error("Error setting trade card lists: ", error);

        })
    }

    /**
     *
     * @param tradeCard new trade card object to update the lists for
     * @param previousCard previous trade card object to compare with
     * @returns {Promise<{-readonly [P in keyof *[]]: Awaited<*[][P]>} | void>}
     */
    static updateTradeCardList(tradeCard, previousCard) {
        const wantedCollectionRef = TradeCardListsCollection.getWantedCollection(tradeCard);
        const haveCollectionRef = TradeCardListsCollection.getHaveCollection(tradeCard);

        // Update the wanted and have lists in the trade card document


        return Promise.all([
            tradeCard.wantList.items.map((pokemon) => {
                if (pokemon?.id) {
                    return setDoc(doc(wantedCollectionRef, pokemon.id), pokemon.toFirestore());
                } else {
                    return addDoc(wantedCollectionRef, pokemon.toFirestore());
                }
            }),
            tradeCard.haveList.items.map((pokemon) => {
                if (pokemon?.id) {
                    return setDoc(doc(haveCollectionRef, pokemon.id), pokemon.toFirestore());
                } else {
                    return addDoc(haveCollectionRef, pokemon.toFirestore());
                }
            }),
        ]).then(() => {
            const currentWantIds = new Set(
                tradeCard ? tradeCard.wantList.items.map(p => p.id) : []
            );

            for (const pokemon of previousCard.wantList.items) {
                if (!currentWantIds.has(pokemon.id)) {
                    deleteDoc(doc(wantedCollectionRef, pokemon.id)).then(() => {
                        console.log(`Deleted wanted Pokemon with ID: ${pokemon.id}`);
                    }).catch((error) => {
                        console.error(`Error deleting wanted Pokemon with ID ${pokemon.id}: `, error);
                    });
                }
            }
            const currentHaveIds = new Set(
                tradeCard ? tradeCard.haveList.items.map(p => p.id) : []
            );

            for (const pokemon of previousCard.haveList.items) {
                if (!currentHaveIds.has(pokemon.id)) {
                    deleteDoc(doc(haveCollectionRef, pokemon.id)).then(() => {
                        console.log(`Deleted have Pokemon with ID: ${pokemon.id}`);
                    }).catch((error) => {
                        console.error(`Error deleting have Pokemon with ID ${pokemon.id}: `, error);
                    });
                }
            }
        }).
        catch((error) => {
            console.error("Error setting trade card lists: ", error);

        })
    }


    static async getTradeCardLists(tradeCard) {
        const wantedCollectionRef = TradeCardListsCollection.getWantedCollection(tradeCard);
        const haveCollectionRef = TradeCardListsCollection.getHaveCollection(tradeCard);

        const [wantedSnapshot, haveSnapshot] = await Promise.all([
            getDocs(wantedCollectionRef),
            getDocs(haveCollectionRef),
        ]);

        tradeCard.wantList.items.splice(0, tradeCard.wantList.items.length);
        wantedSnapshot.forEach((doc) => {
            tradeCard.wantList.addSinglePokemon(doc.id, doc.data());
        });

        tradeCard.haveList.items.splice(0, tradeCard.haveList.items.length);
        haveSnapshot.forEach((doc) => {
            tradeCard.haveList.addSinglePokemon(doc.id, doc.data());
        });
    }

}