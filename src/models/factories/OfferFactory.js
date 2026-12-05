export default class OfferFactory {
    /**
     * Returns the number of pending offers for a user that are not created by the user.
     * @param offers Users array of offer objects
     * @param  user User object
     * @returns Number that indicates how many offers are pending for
     * the user that are not created by the user
     */
    static getNotificationNumber(offers, user) {
        if(offers[0] !== null) {
            return offers.filter(offer => offer.status === 'Pending' && offer.offerCreator.uid !== user?.uid).length;
        }
    }


}