export const FLY_TOGGLE_IMAGE_ARRAY = [
    {
        src: '/Images/CanFlyImage.png',
        value: 'All Trade Methods',
        firebaseArray: null,
    },
    {
        src: '/Images/CanFlyImage.png',
        value: 'Can Fly',
        firebaseArray: ['Can Fly', 'Cant Fly']
    }, {
        src: '/Images/CantFlyImageTwo.png',
        value: 'Cant Fly',
        firebaseArray: ['Cant Fly']
    },
    {
        src: '/Images/RemoteTradeImage.webp',
        value: 'Remote Trade',
        firebaseArray: ['Remote Trade']
    }]
export const FLY_TOGGLE_IMAGE_DEFAULT = FLY_TOGGLE_IMAGE_ARRAY[0]
export const MIRROR_TOGGLE_IMAGE_ARRAY = [
    {
        src: '/Images/isNotMirror.png',
        value: 'Mirror/Not Mirror Trades',
        firebaseArray: null
    },
    {
        src: '/Images/isMirror.png',
        value: 'Mirror Trades',
        firebaseArray: ['Mirror Trades']
    }
]
export const MIRROR_TOGGLE_IMAGE_DEFAULT = MIRROR_TOGGLE_IMAGE_ARRAY[0]
export const TRINKET_TOGGLE_IMAGE_ARRAY = [
    {
        src: '/Images/UseAnyTrinket.png',
        value: 'Any Trinket Usage',
        firebaseArray: null
    },
    {
        src: '/Images/UseTrinket.png',
        value: 'Use Your Trinket',
        firebaseArray: ['Your Trinket']
    },
    {
        src: '/Images/UseTrinket.png',
        value: 'Other Trader Uses Trinket',
        firebaseArray: ['My Trinket']
    }
]
export const TRINKET_TOGGLE_IMAGE_DEFAULT = TRINKET_TOGGLE_IMAGE_ARRAY[0]
