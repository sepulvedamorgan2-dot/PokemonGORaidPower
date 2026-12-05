import cloneDeep from "lodash.clonedeep";
import {PokemonList} from "@/models/PokemonList.js";
import GameDataApi from "@/models/factories/GameDataApi.js";
import {TradeCardCollection} from "@/firebase/TradeCardCollection.js";
import {TradeCardListsCollection} from "@/firebase/TradeCardListsCollection.js";
import { serverTimestamp } from "firebase/firestore";

/**
 * TradeCard represents a trade card that contains a list of Pokémon the user has and wants.
 * It also contains options for both have and want lists, which are represented as TagObjects.
 * @param data An object containing the properties of the TradeCard.
 */
export function TradeCard(data = {}) {
    this.ownerUid = data.ownerUid ?? '';
    this.owner = data.owner ?? '';
    this.id = data.id ?? null;
    this.lastEdited = data.lastEdited ?? null;
    this.status = data.status ?? TradeCardCollection.CARD_STATUS_UNLISTED;
    this.title = data.title ?? '';
    this.featuredPokemon = data.featuredPokemon ?? [];
    this.allBackgrounds = data.allBackgrounds ?? [];
    this.allTags = data.allTags ?? [];
    this.allHaveImages = data.allHaveImages ?? [];
    this.allWantImages = data.allWantImages ?? [];
    this.allowCustomOffers = data.allowCustomOffers ?? false;
    this.flyingOrRemote = data.flyingOrRemote ?? 'Cant Fly';
    this.haveList = data.haveList
        ? new PokemonList(data.haveList)
        : new PokemonList();
    this.wantList = data.wantList ?
        new PokemonList(data.wantList)
        : new PokemonList();
    this.haveOptions = {
        canFly: data.haveOptions?.canFly ?? 'Can Fly',
        trinketUsage: data.haveOptions?.trinketUsage ?? 'No Trinket',
        guaranteedLuckies: data.haveOptions?.guaranteedLuckies ?? 'N/A'
    };
    this.wantOptions = {
        trinketUsage: data.wantOptions?.trinketUsage ?? 'No Trinket',
        tradeFriendship: data.wantOptions?.tradeFriendship ?? 'No Friendship Info',
        mirrorTrades: data.wantOptions?.mirrorTrades ?? 'N/A',
        guaranteedLuckies: data.wantOptions?.guaranteedLuckies ?? 'N/A'
    }



    this.assignFeaturedPokemon = function () {
        this.featuredPokemon = []

        if (this.haveList?.items?.length > 0) {
            for (let i = 0; i < this.haveList.items.length && i < 3; i++) {

                this.featuredPokemon.push(

                    this.haveList.items[i].toFirestore()
                )

            }

        }
        const haveItems = this.haveList?.items ?? [];
        const wantItems = this.wantList?.items ?? [];
        const allPokemon = [...this.haveList?.items, ...this.wantList?.items];
        const haveNames = new Set();
        const wantNames = new Set();
        const backgrounds = new Set();
        const tags = new Set();
        for (const item of haveItems) {
            const pokemonImage = item?.pokemon?.image?.trim().toLowerCase();
            if (pokemonImage) haveNames.add(pokemonImage);
        }

        for (const item of wantItems) {
            const pokemonImage = item?.pokemon?.image?.trim().toLowerCase();
            if (pokemonImage) wantNames.add(pokemonImage);
        }
        for (const item of allPokemon) {

            const details = item?.tradeDetails ?? {};

            for (const [key, value] of Object.entries(details)) {
                if (value === undefined || value === null || value === '' || value === 'None') {
                    continue;
                }

                if (key === 'tradeBackground') {
                    backgrounds.add(String(value));
                } else if (key !== 'tradeBackground' && key !== 'tradeQuantity') {
                    tags.add(String(value));
                }
            }
        }
        this.allBackgrounds = Array.from(backgrounds);
        this.allTags = Array.from(tags);
        this.allHaveImages = Array.from(haveNames);
        this.allWantImages = Array.from(wantNames);

    }
    this.getUnreffedClone = function () {
        return cloneDeep(this);
    }

    this.saveCardChanges = function(sourceCard, previousCard) {
        if (!sourceCard) return;
        console.log(sourceCard);
        if(sourceCard.title === '') {
            sourceCard.title = sourceCard.owner.uid
        }
        this.owner = sourceCard.owner ?? this.owner;
        this.title = sourceCard.title ?? this.title;
        this.status = sourceCard.status ?? this.status;
        this.lastEdited = sourceCard.lastEdited ?? this.lastEdited;
        this.flyingOrRemote = sourceCard.flyingOrRemote ?? this.flyingOrRemote;
        this.featuredPokemon = sourceCard.featuredPokemon ?? this.featuredPokemon;
        this.allBackgrounds = sourceCard.allBackgrounds ?? this.allBackgrounds;
        this.allTags = sourceCard.allTags ?? this.allTags;
        this.allHaveImages = sourceCard.allHaveImages ?? this.allHaveImages;
        this.allWantImages = sourceCard.allWantImages ?? this.allWantImages;
        this.wantList = sourceCard.wantList ?? this.wantList;
        this.haveList = sourceCard.haveList ?? this.haveList;
        this.haveOptions = sourceCard.haveOptions ?? this.haveOptions;
        this.wantOptions = sourceCard.wantOptions ?? this.wantOptions;
        this.allowCustomOffers = sourceCard.allowCustomOffers ?? this.allowCustomOffers;
        this.assignFeaturedPokemon();
        TradeCardCollection.updateTradeCard(this).then(() => {
            TradeCardListsCollection.updateTradeCardList(this, previousCard).then(() => {
                console.log("Trade card and lists updated successfully.");
            }).catch((error) => {
                console.error("Error updating trade card lists: ", error);
            });
        })
    }
    this.addHaveList = async function (pokemon) {
        console.log(this.haveList.items.some(p => p.pokemon.image === pokemon.pokemon.image))
        if(this.haveList.items.some(p => p.pokemon.image === pokemon.pokemon.image)) {
            console.log('')
            this.removeFromHaveList(pokemon)
        } else {
            if (pokemon?.id) {
                this.haveList.addSinglePokemon(null, pokemon);
                this.assignFeaturedPokemon();
            } else {
                await GameDataApi.fetchSinglePokemon(pokemon)
                    .then(fetchedPokemon => {
                        if (fetchedPokemon) {
                            this.haveList.addSinglePokemon(null, fetchedPokemon);
                            this.assignFeaturedPokemon();
                        } else {
                            console.error('Failed to fetch pokemon for have list:', pokemon);
                        }
                    });
            }
        }
    }
    this.getStatusBadgeClass = function() {
            if (this.status === TradeCardCollection.CARD_STATUS_ACTIVE) {
                return 'bg-success';
            } else if (this.status === TradeCardCollection.CARD_STATUS_REQUIRES_ACTION) {
                return 'bg-typefire';
            } else if (this.status === TradeCardCollection.CARD_STATUS_UNLISTED) {
                return 'bg-secondary';
            }
            return 'bg-secondary';
        }



    this.addWantedList = async function (pokemon) {
        if(this.wantList.items.some(p => p.pokemon.image === pokemon.pokemon.image)) {
            this.removeFromWantedList(pokemon)
        } else {
            this.wantList.addSinglePokemon(null, pokemon);
        }
        this.assignFeaturedPokemon()
    }

    this.removeFromHaveList = function (pokemon) {
        console.log(pokemon)
        // if (pokemon?.id) {
        //     this.haveList.removeClientSide(pokemon);
        // } else {
            this.haveList.removeByUID(pokemon?.pokemon?.uniquePokemonId);
        // }
        this.assignFeaturedPokemon()
    }
    this.removeFromWantedList = function (pokemon) {
        this.wantList.removeByImage(pokemon.pokemon.image);
        this.assignFeaturedPokemon()
    }
    this.updateOptionClasses = function () {
        for (let i = 0; i < defaultWantOptions.length; i++) {
            for (const [key, value] of Object.entries(this.wantOptions)) {
                if (key === defaultWantOptions[i].key) {
                    for (const option of defaultWantOptions[i].optionsArray) {
                        if (option.selected === value) {
                            defaultWantOptions[i].tagClass = {className: option.tagClass, selected: option.selected};
                            break;
                        }
                    }
                }
            }
        }
    }


    this.toFirestore = function () {
        this.assignFeaturedPokemon();
        if (this.title === '') {
            this.title = this.owner?.displayName + 's Trade';
        }

        return {
            ownerUid: this.ownerUid,
            status: this.status,
            title: this.title,
            featuredPokemon: this.featuredPokemon,
            allBackgrounds: this.allBackgrounds,
            allTags: this.allTags,
            lastEdited: serverTimestamp(),
            allHaveImages: this.allHaveImages,
            allWantImages: this.allWantImages,
            allowCustomOffers: this.allowCustomOffers,
            flyingOrRemote: this.flyingOrRemote,
            owner: this.owner,
            haveOptions: {
                canFly: this.haveOptions?.canFly ?? 'Can Fly',
                trinketUsage: this.haveOptions?.trinketUsage ?? 'No Trinket',
                guaranteedLuckies: this.haveOptions?.guaranteedLuckies ?? 'N/A'
            },
            wantOptions: {
                trinketUsage: this.wantOptions?.trinketUsage ?? 'No Trinket',
                tradeFriendship: this.wantOptions?.tradeFriendship ?? 'No Friendship Info',
                mirrorTrades: this.wantOptions?.mirrorTrades ?? 'N/A',
                guaranteedLuckies: this.wantOptions?.guaranteedLuckies ?? 'N/A'
            }
        }
    }
}


export const defaultHaveOptions = [

    {
        title: 'Trinket Usage',
        key: 'trinketUsage',
        optionsArray: [
            {selected: 'Any Trinket Usage', tagClass: 'd-none'},
            {selected: 'Trinket', tagClass: 'tertiary'}
        ],
    },
    {
        title: 'Guaranteed Luckies',
        key: 'guaranteedLuckies',
        optionsArray: [
            {selected: 'N/A', tagClass: 'd-none'},
            {selected: 'Guaranteed Luckies', tagClass: 'typeelectric'}
        ],
    }
];
export const    defaultWantOptions = [
    {
        title: 'Trinket Usage',
        key: 'trinketUsage',
        optionsArray: [
            {selected: 'Any Trinket Usage', tagClass: 'd-none'},
            {selected: 'Your Trinket', tagClass: 'tertiary'}
        ],
    },
    {
        title: 'Trade Friendship',
        key: 'tradeFriendship',
        optionsArray: [
            {selected: 'No Friendship Info', tagClass: 'd-none'},
            {selected: 'Instant Registered', tagClass: 'success'},
            {selected: 'Instant Un-Registered', tagClass: 'typedragon'},
            {selected: '7 Day / 800k Dust', tagClass: 'typeground'},
            {selected: '30 Day / 80k Dust', tagClass: 'typeghost'},
        ],
    },
    {
        title: 'Mirror Trade(s)',
        key: 'mirrorTrades',
        optionsArray: [
            {selected: 'Not Mirror Trades', tagClass: 'd-none'},
            {selected: 'Mirror Trades', tagClass: 'typepoison'}
        ],

    }
    ,
    {
        title: 'Guaranteed Luckies',
        key: 'guaranteedLuckies',
        optionsArray: [
            {selected: 'N/A', tagClass: 'd-none'},
            {selected: 'Guaranteed Luckies', tagClass: 'typeelectric'}
        ],

    }

];
