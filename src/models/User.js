import {PokemonList} from "@/models/PokemonList.js";
import {collection, doc, getDoc} from "firebase/firestore";
import {db} from "@/firebase/index.js";
import * as path from "node:path";

const COLLECTION_NAME = 'users';

export function User(data) {
    this.uid = data.uid ?? '';
    this._path = data._path ?? '';
    this.flyingCapability = data.flyingCapability ?? false;
    this.displayName = data.displayName ?? '';
    this.friendshipCode = data.friendshipCode ?? '';
    this.socialMedia = data.socialMedia ?? {
        reddit: null,
        discord: null,
    };

    this.exists = function () {
        return !!this.uid;
    }

    this.toFireStore = function () {
        return {
            flyingCapability: this.flyingCapability,
            uid: this.uid,
            displayName: this.displayName,
            friendshipCode: this.friendshipCode,
            socialMedia: this.socialMedia,
        };
    }
    this.determineUserAccess = function () {
        if (this.uid === false || this.uid === undefined || this.uid === null) {
            return [NOT_SIGNED_IN];
        }
        for(const [key, value] of Object.entries(this.socialMedia)) {
            console.log(key, value);
            if (value === '' || value === null || value === undefined) {
                return [SIGNED_IN_WITHOUT_CONTACT_INFO, NOT_SIGNED_IN];

            }
        }
        if (!(this.displayName === '') && !(this.displayName === '')) {
            return [SIGNED_IN_WITH_CONTACT_INFO, SIGNED_IN_WITHOUT_CONTACT_INFO, NOT_SIGNED_IN];
        }
        return undefined;
    }
}
export const NOT_SIGNED_IN = false
export const SIGNED_IN_WITHOUT_CONTACT_INFO = undefined
export const SIGNED_IN_WITH_CONTACT_INFO = true



User.fromFirestore = function (snapshot, options) {
    const data = snapshot.data(options);
    data.uid = snapshot.id; // Ensure the uid is set from the document ID
    data._path = snapshot.ref.path;
    // Store the document path for later use
    console.log(data)
    return new User( data);

}