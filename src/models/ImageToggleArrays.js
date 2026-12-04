export const FLY_TOGGLE_IMAGE_ARRAY = [
    {
        src: './Images/UnfilteredNoFlyFilter.png',
        value: 'All Flight Methods',
        firebaseArray: null,
    },
    {
        src: './Images/CanFlyFilter.png',
        value: 'Can Fly',
        firebaseArray: 'Can Fly'
    }, {
        src: './Images/CantFlyFilter.png',
        value: 'Cant Fly',
        firebaseArray: 'Cant Fly'
    },
    {
        src: './Images/RemoteTradeImage.png',
        value: 'Remote Trade',
        firebaseArray: 'Remote Trade'
    }]
export const FLY_TOGGLE_IMAGE_DEFAULT = FLY_TOGGLE_IMAGE_ARRAY[0]
export const MIRROR_TOGGLE_IMAGE_ARRAY = [
    {
        src: './Images/NotMirrorFiltered.png',
        value: 'All Trades',
        firebaseArray: null
    },
    {
        src: './Images/MirrorFiltered.png',
        value: 'Mirror Trades',
        firebaseArray: 'Mirror Trades'
    }
]
export const MIRROR_TOGGLE_IMAGE_DEFAULT = MIRROR_TOGGLE_IMAGE_ARRAY[0]
export const TRINKET_TOGGLE_IMAGE_ARRAY = [
    {
        src: './Images/UseAnyTrinket.png',
        value: 'Any Trinket Usage',
        firebaseArray: null
    },
    {
        src: './Images/UseTrinket.png',
        value: 'Use Your Trinket',
        firebaseArray: 'Your Trinket'
    },
    {
        src: './Images/UseTrinket.png',
        value: 'Other Trader Uses Trinket',
        firebaseArray: 'My Trinket'
    }
]
export const TRINKET_TOGGLE_IMAGE_DEFAULT = TRINKET_TOGGLE_IMAGE_ARRAY[0]
