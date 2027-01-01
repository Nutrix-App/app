'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "332a86136237a149e7a51e0fdfd5c2a7",
"assets/AssetManifest.bin.json": "af834ec4335a59a9d4ac50b7e10f2693",
"assets/AssetManifest.json": "a002b026ce7feb66652d3bdbe7a208f7",
"assets/assets/audio/coach/female/five.mp3": "1ad57571733993ba8eb10d0cd586377d",
"assets/assets/audio/coach/female/four.mp3": "e5f3d88455baff0b62c118ba035893c9",
"assets/assets/audio/coach/female/go.mp3": "b7dd5f86f59704eb83cddd4d0d305867",
"assets/assets/audio/coach/female/halfway.mp3": "e8267ab46fc184d3ea39cbe662da9556",
"assets/assets/audio/coach/female/last_stretch.mp3": "c2697b3978498715ecb1eeb3db65ca17",
"assets/assets/audio/coach/female/one.mp3": "7392ce5b7fc34296ab1eadf1f258022f",
"assets/assets/audio/coach/female/rest.mp3": "9c649ac206b56d1e092d890a122a305a",
"assets/assets/audio/coach/female/rhythm.mp3": "5f672204cf74f3c03fb95d4537284f46",
"assets/assets/audio/coach/female/three.mp3": "86e40a87750721888ddcac8858c0ef31",
"assets/assets/audio/coach/female/two.mp3": "7ccedd54c14c5188fbf7c6c5719c2d12",
"assets/assets/audio/coach/male/five.mp3": "be2be884442aba52c70f109741f0968d",
"assets/assets/audio/coach/male/four.mp3": "4d09ec05e082e7ef9aa75eae950f158a",
"assets/assets/audio/coach/male/go.mp3": "6eb0ab5934ffc54706e466a03e0fe21c",
"assets/assets/audio/coach/male/halfway.mp3": "19e20f2ec9e3315e321e84dc7a25561a",
"assets/assets/audio/coach/male/last_stretch.mp3": "d36268e241f13ddb8cf8ee90575ec0f6",
"assets/assets/audio/coach/male/one.mp3": "9904b93cd066e97fcec25914d9ed1316",
"assets/assets/audio/coach/male/rest.mp3": "abc02405726091342bb1e49f4984c0ae",
"assets/assets/audio/coach/male/rhythm.mp3": "1e9f796b206b41cd335dc20953f8b8c3",
"assets/assets/audio/coach/male/three.mp3": "95149bf0adb5b57dcddaae85c3192d5c",
"assets/assets/audio/coach/male/two.mp3": "ce6ed753e7c435a28b30cdf8d75c2c7b",
"assets/assets/audio/workout_bed.mp3": "916de65020b6bcbc683dd2dcf53d03ac",
"assets/assets/exercise_motion/female/alternating-lunges_front.webp": "38e6fffadf736a9ebe44dedbf445cd56",
"assets/assets/exercise_motion/female/alternating-lunges_poster.webp": "ae0ca3652ee67799f7417a837bd417c3",
"assets/assets/exercise_motion/female/alternating-lunges_side.webp": "4445d95096fbce5a26495f6281de7a90",
"assets/assets/exercise_motion/female/arm-circles_front.webp": "517c56e738ade78801f8977534082c0c",
"assets/assets/exercise_motion/female/arm-circles_poster.webp": "e0681684ab2cbb1f44dcd5d8d1def411",
"assets/assets/exercise_motion/female/arm-circles_side.webp": "26e045e0d2bfee2ba1cb93a1388782dd",
"assets/assets/exercise_motion/female/bear-crawl_front.webp": "34ce57efd028f4bc7ef3293f9a890e92",
"assets/assets/exercise_motion/female/bear-crawl_poster.webp": "f94758255baa2f3e6c000f60430db792",
"assets/assets/exercise_motion/female/bear-crawl_side.webp": "4b97d2fdb31c76a776e9d790d0e78cd7",
"assets/assets/exercise_motion/female/bicycle-crunches_front.webp": "ef458e7483f8ea1d11aee7cb8b7d67a3",
"assets/assets/exercise_motion/female/bicycle-crunches_poster.webp": "307511259d1063e233d989090f5df30a",
"assets/assets/exercise_motion/female/bicycle-crunches_side.webp": "489c1ddbf6932691da11343084e284a9",
"assets/assets/exercise_motion/female/bird-dog_front.webp": "60ec542d53d5b23d15bd3782f33842ef",
"assets/assets/exercise_motion/female/bird-dog_poster.webp": "5e1da1b13f86493a3e7dc2327b065d71",
"assets/assets/exercise_motion/female/bird-dog_side.webp": "2978e817db872dcfd0bb942888cb9e4e",
"assets/assets/exercise_motion/female/bodyweight-burpees_front.webp": "4b312a4320c7415dfd111a44c677b435",
"assets/assets/exercise_motion/female/bodyweight-burpees_poster.webp": "0a3d4409e7f7486e3d5742510544a144",
"assets/assets/exercise_motion/female/bodyweight-burpees_side.webp": "b68d71d70a375eb9aff5b331c4c29088",
"assets/assets/exercise_motion/female/bodyweight-squats_front.webp": "b394afb1fb8d8fcb3a99e5ce3ca8ac02",
"assets/assets/exercise_motion/female/bodyweight-squats_poster.webp": "c7b6d6020d51777d4ee63de9eba3ff62",
"assets/assets/exercise_motion/female/bodyweight-squats_side.webp": "411e3fd22dd48d7d1152692efd9742af",
"assets/assets/exercise_motion/female/bulgarian-split-squats_front.webp": "55488f9172eee1e6d20dff51ee5ff7a7",
"assets/assets/exercise_motion/female/bulgarian-split-squats_poster.webp": "c95a3931ae303b01c90dd5dfe7cd5075",
"assets/assets/exercise_motion/female/bulgarian-split-squats_side.webp": "61f77a4260dbf29d894298f37c0adf1b",
"assets/assets/exercise_motion/female/butt-kicks_front.webp": "7d498af779bf1ce52607b4b5095d2431",
"assets/assets/exercise_motion/female/butt-kicks_poster.webp": "0db634920eb72c36820885735a7a5956",
"assets/assets/exercise_motion/female/butt-kicks_side.webp": "43bc0154ff558289e55ce351c00a3296",
"assets/assets/exercise_motion/female/cat-cow-stretch_front.webp": "ebb13931e97ee752cb9a850f6e5d14fd",
"assets/assets/exercise_motion/female/cat-cow-stretch_poster.webp": "fdc00abafbef3adf06b25585febb49e9",
"assets/assets/exercise_motion/female/cat-cow-stretch_side.webp": "c4ec9c1beba25163a625f9c5862631da",
"assets/assets/exercise_motion/female/chest-squeeze-isometric-press_front.webp": "221e485eacffc49660628121ec132556",
"assets/assets/exercise_motion/female/chest-squeeze-isometric-press_poster.webp": "e706dca1e20993d71d22a902b2aac798",
"assets/assets/exercise_motion/female/chest-squeeze-isometric-press_side.webp": "3ab62344e0e720ad5c69b980aff528e8",
"assets/assets/exercise_motion/female/childs-pose-stretch_front.webp": "3207a5c32cbd0ac9cc4d593be4ba59bb",
"assets/assets/exercise_motion/female/childs-pose-stretch_poster.webp": "b0f44f8eba0731a8bb16b16f53bfe276",
"assets/assets/exercise_motion/female/childs-pose-stretch_side.webp": "a86eaa46fef6865f7a7226bde05e4eb5",
"assets/assets/exercise_motion/female/crunches_front.webp": "f223cfa56a31f39783d41f7717dc5ca5",
"assets/assets/exercise_motion/female/crunches_poster.webp": "5e750299090c4be1d8ea5d05a6ceaa37",
"assets/assets/exercise_motion/female/crunches_side.webp": "3e34e793601b0bb0a10e0cb2af660c7f",
"assets/assets/exercise_motion/female/dead-bug_front.webp": "aeafc8c3ae60c57ba4d824c47b6d00e6",
"assets/assets/exercise_motion/female/dead-bug_poster.webp": "90f7f15a9e829e3f615517db7adec858",
"assets/assets/exercise_motion/female/dead-bug_side.webp": "ed7bc08df2f18c9a4295eee1d403156b",
"assets/assets/exercise_motion/female/decline-push-ups_front.webp": "9f0c4b20bfd49a2c0373ac78fd41f569",
"assets/assets/exercise_motion/female/decline-push-ups_poster.webp": "1d0eaa66dbe8e57af7c6f7c40b2abd3b",
"assets/assets/exercise_motion/female/decline-push-ups_side.webp": "ace9749913ca6fb67ff59f4e9d0821d6",
"assets/assets/exercise_motion/female/diamond-push-ups_front.webp": "7047e90983185b21b050a466e8eb0caf",
"assets/assets/exercise_motion/female/diamond-push-ups_poster.webp": "6f5cdf94e8a9fb745a4eda8ede1c17d8",
"assets/assets/exercise_motion/female/diamond-push-ups_side.webp": "8c56e23908b24c71e1a1882ee4562b99",
"assets/assets/exercise_motion/female/front-arm-raises_front.webp": "edd9677bb47c6100f5e1fe83ee15536c",
"assets/assets/exercise_motion/female/front-arm-raises_poster.webp": "8c7d37fc42a515bc6dce7480fbe76e19",
"assets/assets/exercise_motion/female/front-arm-raises_side.webp": "9478c21a920292f2b5716c63e026d5ae",
"assets/assets/exercise_motion/female/full-body-stretch-flow_front.webp": "099b7f1d4c46061131cc2a131ef46ddf",
"assets/assets/exercise_motion/female/full-body-stretch-flow_poster.webp": "be4a3cacafd6d529489109a1f8db85ed",
"assets/assets/exercise_motion/female/full-body-stretch-flow_side.webp": "2c886a6388a5cdca48c86784259008a8",
"assets/assets/exercise_motion/female/glute-bridges_front.webp": "71d771bbb8ef96b06864a96821c1bc74",
"assets/assets/exercise_motion/female/glute-bridges_poster.webp": "ef73621c96d511ca69f09f7618e5ea39",
"assets/assets/exercise_motion/female/glute-bridges_side.webp": "81cc4669dbd0bdb916b324560f1f33e6",
"assets/assets/exercise_motion/female/good-mornings_front.webp": "5e249d8c93b963225bce02f84dafe1aa",
"assets/assets/exercise_motion/female/good-mornings_poster.webp": "4540ea665141c6075a17f3944dedd905",
"assets/assets/exercise_motion/female/good-mornings_side.webp": "f93cba1f0adf6aff71e3248a84dc19e6",
"assets/assets/exercise_motion/female/high-knees_front.webp": "1cc600b8b4fcc051794f9efc6f810b5e",
"assets/assets/exercise_motion/female/high-knees_poster.webp": "e63303395ef5466cac7f885e5f72f597",
"assets/assets/exercise_motion/female/high-knees_side.webp": "f722058a59588a19d955fc6f1e044f90",
"assets/assets/exercise_motion/female/hip-flexor-stretch_front.webp": "d41148f2dfc64f3b00869028f2e0baea",
"assets/assets/exercise_motion/female/hip-flexor-stretch_poster.webp": "9ccac258542bce6c51e4d662d7db801d",
"assets/assets/exercise_motion/female/hip-flexor-stretch_side.webp": "980c0c1fed8bb32d4f81cddcda8978a6",
"assets/assets/exercise_motion/female/incline-push-ups_front.webp": "0c966e960dc918ae4b7c2196e3cf646c",
"assets/assets/exercise_motion/female/incline-push-ups_poster.webp": "3759ac41b4a70b05803639e04c15ff52",
"assets/assets/exercise_motion/female/incline-push-ups_side.webp": "6158f4779151b9a141a0fdfc6ca35b03",
"assets/assets/exercise_motion/female/isometric-bicep-hold_front.webp": "9e06e7b65d6bf17ee14d638d170e28d0",
"assets/assets/exercise_motion/female/isometric-bicep-hold_poster.webp": "f663f0bef1f27d0a845526f23c2c0153",
"assets/assets/exercise_motion/female/isometric-bicep-hold_side.webp": "4db3b4bb4e13febd2a8c7da210c108b7",
"assets/assets/exercise_motion/female/jump-squats_front.webp": "e5552aa1900d96eb7d8773e4f957e2f7",
"assets/assets/exercise_motion/female/jump-squats_poster.webp": "e676d1d39b8e9f1a2426a689d9fbb21a",
"assets/assets/exercise_motion/female/jump-squats_side.webp": "947748001961026557592cd02f49fd54",
"assets/assets/exercise_motion/female/jumping-jacks_front.webp": "5266da27721171d42475dc2b07d76e44",
"assets/assets/exercise_motion/female/jumping-jacks_poster.webp": "a21d9ca56b941a94c0cc7c4bbb63c1c7",
"assets/assets/exercise_motion/female/jumping-jacks_side.webp": "f22662ffad41e377aaa90e3ab68ad735",
"assets/assets/exercise_motion/female/knee-push-ups_front.webp": "446d6a0f0e9f6c8b48db2aadbab2aa34",
"assets/assets/exercise_motion/female/knee-push-ups_poster.webp": "4fd03f1100f0b312f57cf235543504d5",
"assets/assets/exercise_motion/female/knee-push-ups_side.webp": "880e3557c9031b9591acd1f43eca89df",
"assets/assets/exercise_motion/female/lateral-arm-raises_front.webp": "1dc26e36dccbc63f8e62fba0ed2e4d7e",
"assets/assets/exercise_motion/female/lateral-arm-raises_poster.webp": "fc89042856df292aa5df2b6350feb7de",
"assets/assets/exercise_motion/female/lateral-arm-raises_side.webp": "bf996008b5eae18a3405349a8568be4b",
"assets/assets/exercise_motion/female/leg-raises_front.webp": "cd93bcc913eff0c0e03f37ca3a951b81",
"assets/assets/exercise_motion/female/leg-raises_poster.webp": "133d52481848be93c54c5438fe9b3ef9",
"assets/assets/exercise_motion/female/leg-raises_side.webp": "1d19ae7bd19d03e996b71496bac993d6",
"assets/assets/exercise_motion/female/marching-in-place_front.webp": "69a3dc5137d8ece173c4add5a8d54d12",
"assets/assets/exercise_motion/female/marching-in-place_poster.webp": "3fc06f662c7e098545ae72e3547baa3c",
"assets/assets/exercise_motion/female/marching-in-place_side.webp": "c2012e67b27dcbe247dc443d54efa3fa",
"assets/assets/exercise_motion/female/pike-push-ups_front.webp": "8262d7dc7f6d8508cc973ed8e62af8fa",
"assets/assets/exercise_motion/female/pike-push-ups_poster.webp": "ac628db0de71eae8bab0c7d06d48c4a1",
"assets/assets/exercise_motion/female/pike-push-ups_side.webp": "61ea9fa589202b4c509b41b6560ab9df",
"assets/assets/exercise_motion/female/pike-walk-ups_front.webp": "76707c9bd87f9a6e9d406adb77f12781",
"assets/assets/exercise_motion/female/pike-walk-ups_poster.webp": "69fddfa53afebdc54ff40c3be1cb1ec7",
"assets/assets/exercise_motion/female/pike-walk-ups_side.webp": "d58f265cf1091ea58460191b633a523d",
"assets/assets/exercise_motion/female/plank-hold_front.webp": "0124af8ba4ea0ddb0771667eb6a605af",
"assets/assets/exercise_motion/female/plank-hold_poster.webp": "96cbdd332f5c00745e5df9c79a68706d",
"assets/assets/exercise_motion/female/plank-hold_side.webp": "591e0d7bff92b487b23ece76885b4c0a",
"assets/assets/exercise_motion/female/plank-shoulder-taps_front.webp": "a5ada8ff2152710d70e864dc5d57b499",
"assets/assets/exercise_motion/female/plank-shoulder-taps_poster.webp": "bcba02f9a9c18e4b04ac162b372513ab",
"assets/assets/exercise_motion/female/plank-shoulder-taps_side.webp": "1678c26235dad8d4584f009f0959ce60",
"assets/assets/exercise_motion/female/plank-up-downs_front.webp": "0893a368c26b7e0e6a758f850b31764c",
"assets/assets/exercise_motion/female/plank-up-downs_poster.webp": "01fd4ec763e53beab0d8f61ae4d39e06",
"assets/assets/exercise_motion/female/plank-up-downs_side.webp": "dbc7135956c1e54d45d56a7f22774f4a",
"assets/assets/exercise_motion/female/prone-y-raises_front.webp": "4272fc3d17746aade3918a9a8a6ed42c",
"assets/assets/exercise_motion/female/prone-y-raises_poster.webp": "852ea79830c55b32545002e29a41315b",
"assets/assets/exercise_motion/female/prone-y-raises_side.webp": "006e61806ff713b88034f602bc4dda80",
"assets/assets/exercise_motion/female/push-up-plus_front.webp": "cbb8a58bd4a5b070c5dd8471e122e445",
"assets/assets/exercise_motion/female/push-up-plus_poster.webp": "6b8631378912fc836e8f9925425c06e2",
"assets/assets/exercise_motion/female/push-up-plus_side.webp": "4e566374fb17998506317d80e5d2d175",
"assets/assets/exercise_motion/female/push-up-to-side-plank_front.webp": "ea62476a59f47f36a1c8fd9bd3424aa7",
"assets/assets/exercise_motion/female/push-up-to-side-plank_poster.webp": "8768ca57e18b27c476ce0ad0e6ff2038",
"assets/assets/exercise_motion/female/push-up-to-side-plank_side.webp": "e5a8f35d9a3627218c270acf664ef89f",
"assets/assets/exercise_motion/female/reverse-plank_front.webp": "22b60ed29a66d3cf0ed03e320d9801e3",
"assets/assets/exercise_motion/female/reverse-plank_poster.webp": "48bb629735c36bb1cabf4c4a72811876",
"assets/assets/exercise_motion/female/reverse-plank_side.webp": "38536e51b149904870f439c4ad18277f",
"assets/assets/exercise_motion/female/reverse-snow-angels_front.webp": "4ca9f4542788f96f9737847947419519",
"assets/assets/exercise_motion/female/reverse-snow-angels_poster.webp": "4d772d0cdd14be1ab7b5fce4cacf669e",
"assets/assets/exercise_motion/female/reverse-snow-angels_side.webp": "fd8076d0f248f408d6e75171d22bf876",
"assets/assets/exercise_motion/female/russian-twists_front.webp": "b1933ff68c0478ebfa7ea9dce89999f8",
"assets/assets/exercise_motion/female/russian-twists_poster.webp": "e6632bda79c90a9349973ee45548f4c9",
"assets/assets/exercise_motion/female/russian-twists_side.webp": "784567d70cc3fc928d190b302939f7a6",
"assets/assets/exercise_motion/female/shoulder-circles_front.webp": "3caf21bebda74d1e4a36c921853c3afc",
"assets/assets/exercise_motion/female/shoulder-circles_poster.webp": "fa3fecd6a77385dcadbd2ec65b6f365c",
"assets/assets/exercise_motion/female/shoulder-circles_side.webp": "d1f4587d9b78190967575fec7268a8dd",
"assets/assets/exercise_motion/female/single-leg-glute-bridge_front.webp": "d2b51253a6a9280276beb3ab062896b8",
"assets/assets/exercise_motion/female/single-leg-glute-bridge_poster.webp": "61e49bd2bcc87cf03907fd4af81f6398",
"assets/assets/exercise_motion/female/single-leg-glute-bridge_side.webp": "445478df223c024289bf6dfb47140621",
"assets/assets/exercise_motion/female/squat-to-overhead-reach_front.webp": "7e528de0345c36e493cd16f504b92979",
"assets/assets/exercise_motion/female/squat-to-overhead-reach_poster.webp": "70b51ace435216ac43b0e77d44d780c8",
"assets/assets/exercise_motion/female/squat-to-overhead-reach_side.webp": "e3ac23f0ed9721e88fa958771fa70037",
"assets/assets/exercise_motion/female/standard-push-ups_front.webp": "26e77f166a9c1a64bbe5edea1d6e34e1",
"assets/assets/exercise_motion/female/standard-push-ups_poster.webp": "a2fffbe757dc751fc5195e71502982b7",
"assets/assets/exercise_motion/female/standard-push-ups_side.webp": "c92cd9f6499a2efaff225dc92abcbda1",
"assets/assets/exercise_motion/female/standing-hamstring-stretch_front.webp": "f79488b3cd59da378ec856a1b77534b6",
"assets/assets/exercise_motion/female/standing-hamstring-stretch_poster.webp": "136bbe03db0f9e347ad5272df076ed40",
"assets/assets/exercise_motion/female/standing-hamstring-stretch_side.webp": "16a49d5c61acbeb96fc938ace54740e4",
"assets/assets/exercise_motion/female/standing-toe-taps_front.webp": "ed8f73fad96902aab4538e7881b61be4",
"assets/assets/exercise_motion/female/standing-toe-taps_poster.webp": "ea79822b8fb476e4b718e52b942e5c08",
"assets/assets/exercise_motion/female/standing-toe-taps_side.webp": "1c2cae00e097945f92ddf4065fd14d9c",
"assets/assets/exercise_motion/female/step-touch_front.webp": "8b30422f15e770447e83d5ba530b502c",
"assets/assets/exercise_motion/female/step-touch_poster.webp": "2c74890ac0f9ae5babb0a3d2cc5dddae",
"assets/assets/exercise_motion/female/step-touch_side.webp": "6d0307561ddc05c767acd3a35140fcf7",
"assets/assets/exercise_motion/female/sumo-squats_front.webp": "f452358c8c040e12151d91647677762c",
"assets/assets/exercise_motion/female/sumo-squats_poster.webp": "c88c1ed3e4e145738eaa0751df44d986",
"assets/assets/exercise_motion/female/sumo-squats_side.webp": "ef01618452580fead9ad7fe9e5f59d08",
"assets/assets/exercise_motion/female/superman-arm-pulses_front.webp": "c76ec9d3ec2fd352be331ece37e0f727",
"assets/assets/exercise_motion/female/superman-arm-pulses_poster.webp": "447d515407ed4089c57491270ffdbd03",
"assets/assets/exercise_motion/female/superman-arm-pulses_side.webp": "81a2561705c4fc8dd2a159b8da7a9cc6",
"assets/assets/exercise_motion/female/superman-pulses_front.webp": "906eda6bce8bce8dcc32caf8f87da092",
"assets/assets/exercise_motion/female/superman-pulses_poster.webp": "70eedd88c81b418154a28b84c0960eb9",
"assets/assets/exercise_motion/female/superman-pulses_side.webp": "6794996bced8d8c8a85ad973124713a4",
"assets/assets/exercise_motion/female/superman_front.webp": "6f54b985bd10e363214ff10faa468074",
"assets/assets/exercise_motion/female/superman_poster.webp": "9f09b82257ca16937e4cfda508758375",
"assets/assets/exercise_motion/female/superman_side.webp": "57d9299b62d6eb7b71147d7deb5e04ea",
"assets/assets/exercise_motion/female/swimmers_front.webp": "0ebb774eb7321fbfc00b353083d424b2",
"assets/assets/exercise_motion/female/swimmers_poster.webp": "f2720ac09aacc1de0f4f8740c0b73859",
"assets/assets/exercise_motion/female/swimmers_side.webp": "914926fa380202eea026482439da70da",
"assets/assets/exercise_motion/female/tricep-dips_front.webp": "7a2ee4a07d3fc156115c01cc11a526a3",
"assets/assets/exercise_motion/female/tricep-dips_poster.webp": "31ac0f4161fc977a69acb64af30edc2e",
"assets/assets/exercise_motion/female/tricep-dips_side.webp": "789d60087511cb20722c118179d7ed4d",
"assets/assets/exercise_motion/female/tricep-push-ups_front.webp": "a64e75c684ad87cba20aac1934c354f7",
"assets/assets/exercise_motion/female/tricep-push-ups_poster.webp": "2f4628461f1ccea1091cb80fcddeae80",
"assets/assets/exercise_motion/female/tricep-push-ups_side.webp": "562425a1d58a0e92f89c738f606035c4",
"assets/assets/exercise_motion/female/v-ups_front.webp": "c4ecba23f00679f2429f25fda9b41d35",
"assets/assets/exercise_motion/female/v-ups_poster.webp": "4e7470aa6104be2d28da6833e2b04c87",
"assets/assets/exercise_motion/female/v-ups_side.webp": "756ee96a6eb1f0e8c1369f45f5e34297",
"assets/assets/exercise_motion/female/wall-handstand-hold_front.webp": "e790d719ccda4564c1a15776e56bcc82",
"assets/assets/exercise_motion/female/wall-handstand-hold_poster.webp": "107306a372b1bc661a84f1c184936742",
"assets/assets/exercise_motion/female/wall-handstand-hold_side.webp": "c7df5224f3b6daeb52ed9bd830989fe7",
"assets/assets/exercise_motion/female/wall-sit_front.webp": "b7e280583b548da1458293ee8d2976ae",
"assets/assets/exercise_motion/female/wall-sit_poster.webp": "01373fe6dbdbcd660d69d11b3d0115f6",
"assets/assets/exercise_motion/female/wall-sit_side.webp": "836800a9468aa2e3fbb0d0e8121be88d",
"assets/assets/exercise_motion/female/wide-push-ups_front.webp": "4408d28746d48a731ab7d7ac6c8f25e2",
"assets/assets/exercise_motion/female/wide-push-ups_poster.webp": "44c809ecb04ac6593b98d2305c206e6c",
"assets/assets/exercise_motion/female/wide-push-ups_side.webp": "9c0617fb43d65ed3143e0a9d1ee907f9",
"assets/assets/exercise_motion/female/y-t-w-raises_front.webp": "0ee0a693ca6927abd47ece20994880cb",
"assets/assets/exercise_motion/female/y-t-w-raises_poster.webp": "c42489e31d6b0b207d972433a71d7959",
"assets/assets/exercise_motion/female/y-t-w-raises_side.webp": "a59964a811c8aa778f95a4517dd04464",
"assets/assets/exercise_motion/male/alternating-lunges_front.webp": "d7ff932c31ab31faf3098548dd70339b",
"assets/assets/exercise_motion/male/alternating-lunges_poster.webp": "7384e6f5fef80d5426b618128f3e5e89",
"assets/assets/exercise_motion/male/alternating-lunges_side.webp": "c8fac8157e3a471f96cdd4954f756722",
"assets/assets/exercise_motion/male/arm-circles_front.webp": "f5fdb40e8fc9e9df3a5164fef5e0ef43",
"assets/assets/exercise_motion/male/arm-circles_poster.webp": "afe6fcf600e20dfa511369ab04fadddd",
"assets/assets/exercise_motion/male/arm-circles_side.webp": "a629f204a9f948fa268f3cc983036058",
"assets/assets/exercise_motion/male/bear-crawl_front.webp": "abc10f49a1fdda4bdcd9e5ccbf943b04",
"assets/assets/exercise_motion/male/bear-crawl_poster.webp": "7a75b4a4ead6e97371e1015fb6060e03",
"assets/assets/exercise_motion/male/bear-crawl_side.webp": "3a28bd00f582634bfe4b4c3dae34a345",
"assets/assets/exercise_motion/male/bicycle-crunches_front.webp": "6d06311d1911db879396a510c98a88b0",
"assets/assets/exercise_motion/male/bicycle-crunches_poster.webp": "6b2689895259d517ee1156ade727450f",
"assets/assets/exercise_motion/male/bicycle-crunches_side.webp": "86d75c0f935395fcd76022c98b8afe9e",
"assets/assets/exercise_motion/male/bird-dog_front.webp": "753beca04523c48875013a1255a1030c",
"assets/assets/exercise_motion/male/bird-dog_poster.webp": "e66e51d2b49966aa4345b799495e8f7c",
"assets/assets/exercise_motion/male/bird-dog_side.webp": "90ee8eadbff17a58b2ed3d4dda643d92",
"assets/assets/exercise_motion/male/bodyweight-burpees_front.webp": "a5d2bf2539c7befa791e85e24f09c112",
"assets/assets/exercise_motion/male/bodyweight-burpees_poster.webp": "ba75e8bc2398a939479c7c33472b3e63",
"assets/assets/exercise_motion/male/bodyweight-burpees_side.webp": "6a8880adc01b5a9d3cb7dfcfea4a0428",
"assets/assets/exercise_motion/male/bodyweight-squats_front.webp": "f61e510e98bafd1d186892d43678e3f3",
"assets/assets/exercise_motion/male/bodyweight-squats_poster.webp": "530e07621d995629334a9d2b8551e7dd",
"assets/assets/exercise_motion/male/bodyweight-squats_side.webp": "961504f7d83d38ab754c9105a586738c",
"assets/assets/exercise_motion/male/bulgarian-split-squats_front.webp": "3a70a4ed09679c2c470b0d13c73ecbc8",
"assets/assets/exercise_motion/male/bulgarian-split-squats_poster.webp": "cdb2abb94beab5f0a75b92be21e318ce",
"assets/assets/exercise_motion/male/bulgarian-split-squats_side.webp": "73d671608b4a7221fc3f7c316d55591e",
"assets/assets/exercise_motion/male/butt-kicks_front.webp": "eaefe0658bba596f48d73325a86803c1",
"assets/assets/exercise_motion/male/butt-kicks_poster.webp": "e5203147a584017264c558bceb7560a3",
"assets/assets/exercise_motion/male/butt-kicks_side.webp": "0761fad057813aa7b8f26353419ea713",
"assets/assets/exercise_motion/male/cat-cow-stretch_front.webp": "3b3a148005f8f70b88d2aeeedd1d0b51",
"assets/assets/exercise_motion/male/cat-cow-stretch_poster.webp": "345f1251975a5980ccca94d27b29bf51",
"assets/assets/exercise_motion/male/cat-cow-stretch_side.webp": "fa956a618643569a241eafbd56b299e7",
"assets/assets/exercise_motion/male/chest-squeeze-isometric-press_front.webp": "4e7cd1f86cce977fa5581298ea3229de",
"assets/assets/exercise_motion/male/chest-squeeze-isometric-press_poster.webp": "da41d36b989e880c7ea7e7599bf5b451",
"assets/assets/exercise_motion/male/chest-squeeze-isometric-press_side.webp": "3c0bd697127f20ed07bfa17662da0e26",
"assets/assets/exercise_motion/male/childs-pose-stretch_front.webp": "0a74137864f9e70745d0da8001bbc720",
"assets/assets/exercise_motion/male/childs-pose-stretch_poster.webp": "4d1d2b3b1d28ff995e912f5c4b481297",
"assets/assets/exercise_motion/male/childs-pose-stretch_side.webp": "d9ba3c333bdc18a3d22eb864a3b33901",
"assets/assets/exercise_motion/male/crunches_front.webp": "b2d6f5d281736098814db529545749e8",
"assets/assets/exercise_motion/male/crunches_poster.webp": "dd60c7cf290a3a03f6f74c2d4c021d5d",
"assets/assets/exercise_motion/male/crunches_side.webp": "eb35ef08f28017d405cbd32118418ce1",
"assets/assets/exercise_motion/male/dead-bug_front.webp": "1b71873b4ac86ed1834c1d413f639eca",
"assets/assets/exercise_motion/male/dead-bug_poster.webp": "422ea7746452e0659714c7a376c1c304",
"assets/assets/exercise_motion/male/dead-bug_side.webp": "54dc4500fb4f59f4e1a7bd00745e4044",
"assets/assets/exercise_motion/male/decline-push-ups_front.webp": "04a17d9e04a661ff3b04b292fda7994b",
"assets/assets/exercise_motion/male/decline-push-ups_poster.webp": "af787989db4b8ad6da3a4137e9d429f6",
"assets/assets/exercise_motion/male/decline-push-ups_side.webp": "3c992a0c764c893e5f07e7743ad730f2",
"assets/assets/exercise_motion/male/diamond-push-ups_front.webp": "758113cd3faca408e1222b7f352c6454",
"assets/assets/exercise_motion/male/diamond-push-ups_poster.webp": "747f0ee3c4187168c18ccb00def1d98f",
"assets/assets/exercise_motion/male/diamond-push-ups_side.webp": "7515ad994920994a14bc10cf53b9a2a0",
"assets/assets/exercise_motion/male/front-arm-raises_front.webp": "fdb998bf61a7f0c16aef0932339fa540",
"assets/assets/exercise_motion/male/front-arm-raises_poster.webp": "32a98a8ecc2f0070f6c48c8b20a24ca0",
"assets/assets/exercise_motion/male/front-arm-raises_side.webp": "8e154aa8d06e0f8ff9656740924edad0",
"assets/assets/exercise_motion/male/full-body-stretch-flow_front.webp": "94df72060976b5deae5c1085e180cafc",
"assets/assets/exercise_motion/male/full-body-stretch-flow_poster.webp": "163d2d0afc2f19d39db6ee191d26e1f7",
"assets/assets/exercise_motion/male/full-body-stretch-flow_side.webp": "11c79ce4d2dba52af26037a6a6b104f6",
"assets/assets/exercise_motion/male/glute-bridges_front.webp": "3b6474bec4619a5e0441e867d973ee99",
"assets/assets/exercise_motion/male/glute-bridges_poster.webp": "b5527359ae579825d7a81ddcfeaf3a2c",
"assets/assets/exercise_motion/male/glute-bridges_side.webp": "6f6e4b0ef281d4c5dea507c03bf868aa",
"assets/assets/exercise_motion/male/good-mornings_front.webp": "887a11a4b53ec704e12db40f6cfd0625",
"assets/assets/exercise_motion/male/good-mornings_poster.webp": "49c8c3a79ae78adee291740ae4eddfd5",
"assets/assets/exercise_motion/male/good-mornings_side.webp": "99a25490c401c30fcc56fd6fdef105e7",
"assets/assets/exercise_motion/male/high-knees_front.webp": "4684f02d3b307e0d54d4c97a22f8d47b",
"assets/assets/exercise_motion/male/high-knees_poster.webp": "21deca593241c10b28b638f7a674834b",
"assets/assets/exercise_motion/male/high-knees_side.webp": "7a95fed04433c1d8695ac7a4f219ede1",
"assets/assets/exercise_motion/male/hip-flexor-stretch_front.webp": "8b97a4bdc504b6e425189b37eae8fc02",
"assets/assets/exercise_motion/male/hip-flexor-stretch_poster.webp": "96d4351da711d7164576c827b222d4ec",
"assets/assets/exercise_motion/male/hip-flexor-stretch_side.webp": "de19e9db26fe8ef4f6ac192f302a0aaa",
"assets/assets/exercise_motion/male/incline-push-ups_front.webp": "262a7571670451aa6a66bb17257cd3bb",
"assets/assets/exercise_motion/male/incline-push-ups_poster.webp": "c4f691a2dfa8a4182bfeec646cfbc943",
"assets/assets/exercise_motion/male/incline-push-ups_side.webp": "80112d9456e7a8ee0d5e44ba7dd8bb7a",
"assets/assets/exercise_motion/male/isometric-bicep-hold_front.webp": "45507dc4264f309a4b780981a1770eb6",
"assets/assets/exercise_motion/male/isometric-bicep-hold_poster.webp": "60483711e5d09ac88d021e297f9169d2",
"assets/assets/exercise_motion/male/isometric-bicep-hold_side.webp": "457718451832270a5de90c2d8994c92b",
"assets/assets/exercise_motion/male/jump-squats_front.webp": "6a90c4e0a72e213062d127f849aa125b",
"assets/assets/exercise_motion/male/jump-squats_poster.webp": "74fbb787b46e440471eb970bb0641613",
"assets/assets/exercise_motion/male/jump-squats_side.webp": "60563be6b520c379f04c5db669afa761",
"assets/assets/exercise_motion/male/jumping-jacks_front.webp": "375803964ba0cbfe35884d98d937f923",
"assets/assets/exercise_motion/male/jumping-jacks_poster.webp": "c11ce4d5467ca90882a9bb73fc320dde",
"assets/assets/exercise_motion/male/jumping-jacks_side.webp": "6aabe34ee00e37cbd6f4866b3f61fe99",
"assets/assets/exercise_motion/male/knee-push-ups_front.webp": "d5eb539afd0a6ab649a7f8704f2af06f",
"assets/assets/exercise_motion/male/knee-push-ups_poster.webp": "d5a0e123d618af2c205a6763b18a60bc",
"assets/assets/exercise_motion/male/knee-push-ups_side.webp": "b02737d3a95b55e93f046c3a506398b9",
"assets/assets/exercise_motion/male/lateral-arm-raises_front.webp": "d672681aa114b8174f8bf063ce2fae2b",
"assets/assets/exercise_motion/male/lateral-arm-raises_poster.webp": "395067a692f87baeed597e9810e1bb20",
"assets/assets/exercise_motion/male/lateral-arm-raises_side.webp": "4fecfa332fcf93a631c89e8e40bc30e0",
"assets/assets/exercise_motion/male/leg-raises_front.webp": "4b72a36c1c9c9749799c4c8df0654b7b",
"assets/assets/exercise_motion/male/leg-raises_poster.webp": "226746e33b001b489238303347598de9",
"assets/assets/exercise_motion/male/leg-raises_side.webp": "d0455709e3db638eef4f8abf5f3db265",
"assets/assets/exercise_motion/male/marching-in-place_front.webp": "7ebb4a98bdc9abc0190219871c6ba466",
"assets/assets/exercise_motion/male/marching-in-place_poster.webp": "14d9840eda7095c6c9b47812cb80243b",
"assets/assets/exercise_motion/male/marching-in-place_side.webp": "19a5e29e3953cd1e6da5f91d9af49b04",
"assets/assets/exercise_motion/male/pike-push-ups_front.webp": "5be1444d2253e3d7c76ca22a16e0f851",
"assets/assets/exercise_motion/male/pike-push-ups_poster.webp": "98ce1abc82eb41358c1891376cd7d569",
"assets/assets/exercise_motion/male/pike-push-ups_side.webp": "c6e56e1ac3b3bbcdfc8e040ada7f488c",
"assets/assets/exercise_motion/male/pike-walk-ups_front.webp": "a9407659a3a9d60b0f2fa25e319f8a35",
"assets/assets/exercise_motion/male/pike-walk-ups_poster.webp": "db5ccfa2c74298ce9ec8c508f88f3f8e",
"assets/assets/exercise_motion/male/pike-walk-ups_side.webp": "983e62464ad6d6070c578237cc1f4d35",
"assets/assets/exercise_motion/male/plank-hold_front.webp": "8de113cc747c7bc394222d34796fc7b8",
"assets/assets/exercise_motion/male/plank-hold_poster.webp": "7ae7ebd28d1d660b5ae18ae09a1f500f",
"assets/assets/exercise_motion/male/plank-hold_side.webp": "036139b22dfd4135a1263b0e31e8cb25",
"assets/assets/exercise_motion/male/plank-shoulder-taps_front.webp": "b8c3fc24d66ad47f950b83b0f87a1eb7",
"assets/assets/exercise_motion/male/plank-shoulder-taps_poster.webp": "e9d0ea3e7b7f077dabf4e4fd7e965f4d",
"assets/assets/exercise_motion/male/plank-shoulder-taps_side.webp": "d6aa6ed5d49cf09d5f9c6ac7cc60ae75",
"assets/assets/exercise_motion/male/plank-up-downs_front.webp": "a478b675359145a830b567473d771cc3",
"assets/assets/exercise_motion/male/plank-up-downs_poster.webp": "e2744152299161ab4db8321d7972cc3a",
"assets/assets/exercise_motion/male/plank-up-downs_side.webp": "87e93696577f2b137819e1af6fc7d5f2",
"assets/assets/exercise_motion/male/prone-y-raises_front.webp": "327a42bb3d4db6bcf6b1824f4bee1f1c",
"assets/assets/exercise_motion/male/prone-y-raises_poster.webp": "19ba4d33ea3e8e039ea52525d068b2d0",
"assets/assets/exercise_motion/male/prone-y-raises_side.webp": "16ead7c843263a657b0c9c5d288d8e97",
"assets/assets/exercise_motion/male/push-up-plus_front.webp": "39aee17283e295c244a9713dd0b0d5d0",
"assets/assets/exercise_motion/male/push-up-plus_poster.webp": "29fd5e8ac5ebbdb213546f2e7b7e7a01",
"assets/assets/exercise_motion/male/push-up-plus_side.webp": "800d68e813f6ba7caa8cdfa4c167770c",
"assets/assets/exercise_motion/male/push-up-to-side-plank_front.webp": "f9b0da70d5c546386db3d34b71c1e018",
"assets/assets/exercise_motion/male/push-up-to-side-plank_poster.webp": "3824a971719188544567f8dd93a2b422",
"assets/assets/exercise_motion/male/push-up-to-side-plank_side.webp": "2f43a29dd59975d4a140132e6a52b4a2",
"assets/assets/exercise_motion/male/reverse-plank_front.webp": "b9776d8a68dce4ff0f1897b7a6db858c",
"assets/assets/exercise_motion/male/reverse-plank_poster.webp": "6bf8ae48fb6e4ce181c81adf578f931a",
"assets/assets/exercise_motion/male/reverse-plank_side.webp": "11a720bba9535b0284786a04eb372e40",
"assets/assets/exercise_motion/male/reverse-snow-angels_front.webp": "6ef3a523bcea99fdae57f0f3f4367383",
"assets/assets/exercise_motion/male/reverse-snow-angels_poster.webp": "becf2a997aff14d1b985171e3cd269a0",
"assets/assets/exercise_motion/male/reverse-snow-angels_side.webp": "70c34d34ff4876ecf350681292b9e9f8",
"assets/assets/exercise_motion/male/russian-twists_front.webp": "f470c5c98e4a52597cfca9ec31a453e9",
"assets/assets/exercise_motion/male/russian-twists_poster.webp": "43c61f4d6ce36990984b417c604d8166",
"assets/assets/exercise_motion/male/russian-twists_side.webp": "fb9e72ac8cdfa6d8f0240835ecd420e9",
"assets/assets/exercise_motion/male/shoulder-circles_front.webp": "b371d774c4c7575d87a2b81a55508121",
"assets/assets/exercise_motion/male/shoulder-circles_poster.webp": "7dcb9e30f33987a40c2fca8841d581d5",
"assets/assets/exercise_motion/male/shoulder-circles_side.webp": "57d419407e973d8fcd1651d964200001",
"assets/assets/exercise_motion/male/single-leg-glute-bridge_front.webp": "78a10999f6a1b1446f87f151c41acbbb",
"assets/assets/exercise_motion/male/single-leg-glute-bridge_poster.webp": "b963a43c0608ac76cc38dca6af2ecc8a",
"assets/assets/exercise_motion/male/single-leg-glute-bridge_side.webp": "967f6d0d9103044d787ff2618b347ad3",
"assets/assets/exercise_motion/male/squat-to-overhead-reach_front.webp": "b048cbab0964a9a60f0a21cbae1668c6",
"assets/assets/exercise_motion/male/squat-to-overhead-reach_poster.webp": "d7e24e54ded53abc3a4ecf95e71b6bff",
"assets/assets/exercise_motion/male/squat-to-overhead-reach_side.webp": "7d3ac5797e326fff627c55f6759503de",
"assets/assets/exercise_motion/male/standard-push-ups_front.webp": "1f9c3534508ee8dc4d7781fcfc42de6c",
"assets/assets/exercise_motion/male/standard-push-ups_poster.webp": "c4646baf8f6b85b78d445859d2c9fda2",
"assets/assets/exercise_motion/male/standard-push-ups_side.webp": "baae0e1b13919a626102a77535cf4abd",
"assets/assets/exercise_motion/male/standing-hamstring-stretch_front.webp": "1ca7e1309b0149c492ba2d5730ac764e",
"assets/assets/exercise_motion/male/standing-hamstring-stretch_poster.webp": "08c83889bbae9807581244a8319f40b5",
"assets/assets/exercise_motion/male/standing-hamstring-stretch_side.webp": "02210a3e4a820ce7bdec9ed0a5a6bb9e",
"assets/assets/exercise_motion/male/standing-toe-taps_front.webp": "cbf26f98654517124d3f29ddf2789303",
"assets/assets/exercise_motion/male/standing-toe-taps_poster.webp": "6f5cb6a49a14ac52200076f4810e615c",
"assets/assets/exercise_motion/male/standing-toe-taps_side.webp": "f83beb75b3d1bd4d1f16368da1450eac",
"assets/assets/exercise_motion/male/step-touch_front.webp": "c98e26b4b1751e2388da0726403d5dd1",
"assets/assets/exercise_motion/male/step-touch_poster.webp": "8d2c0a9a70066f73af9ffd0d83402a82",
"assets/assets/exercise_motion/male/step-touch_side.webp": "2ede8dc033554fc20d11656fd9cffed5",
"assets/assets/exercise_motion/male/sumo-squats_front.webp": "39a846106df773da357f076825a107a3",
"assets/assets/exercise_motion/male/sumo-squats_poster.webp": "83e352679958addf2af0eecf151ab885",
"assets/assets/exercise_motion/male/sumo-squats_side.webp": "0b8956f04d971c8abe2abcdbeffecb8f",
"assets/assets/exercise_motion/male/superman-arm-pulses_front.webp": "88d4cb0f86d1865f24edd54343a16d85",
"assets/assets/exercise_motion/male/superman-arm-pulses_poster.webp": "b394aecd7bac84584c1bb75fe2165ad1",
"assets/assets/exercise_motion/male/superman-arm-pulses_side.webp": "d517ef3d77732e77e4a4c2a20c77bee6",
"assets/assets/exercise_motion/male/superman-pulses_front.webp": "092544361d03f16577be9dcbe5c80091",
"assets/assets/exercise_motion/male/superman-pulses_poster.webp": "00cacab277f30fcbfb95a45ef09f49a3",
"assets/assets/exercise_motion/male/superman-pulses_side.webp": "488bbf318a3901af1855107e1c6083aa",
"assets/assets/exercise_motion/male/superman_front.webp": "7ca2d9e492dd93c8bc4720e3665b637f",
"assets/assets/exercise_motion/male/superman_poster.webp": "2f64a81479c37b223d49c54159ce0fb1",
"assets/assets/exercise_motion/male/superman_side.webp": "c94092e5eb9023c460ab57403f127bea",
"assets/assets/exercise_motion/male/swimmers_front.webp": "d99fe5f5288dbf00e97f1ef9cbfc82a1",
"assets/assets/exercise_motion/male/swimmers_poster.webp": "7a9467cb489bdc2caf67bf05c30d6bc1",
"assets/assets/exercise_motion/male/swimmers_side.webp": "f1be5b428675cf4d29bba35722a8c257",
"assets/assets/exercise_motion/male/tricep-dips_front.webp": "358643e0291b73064ff273f15a092edc",
"assets/assets/exercise_motion/male/tricep-dips_poster.webp": "417b9fce11bc8bd33760c9dc67da9fa7",
"assets/assets/exercise_motion/male/tricep-dips_side.webp": "4c7b1ccc9da458026aca0ddf559699fd",
"assets/assets/exercise_motion/male/tricep-push-ups_front.webp": "086d67d207f63ff61dced5b5df178bac",
"assets/assets/exercise_motion/male/tricep-push-ups_poster.webp": "fefe8e20aa9f6995f2f2fec1501e308e",
"assets/assets/exercise_motion/male/tricep-push-ups_side.webp": "7b07c694df380a5a7b5fb269fa44d35d",
"assets/assets/exercise_motion/male/v-ups_front.webp": "86e1a55627ec20b3320f75295a632256",
"assets/assets/exercise_motion/male/v-ups_poster.webp": "9927ef904d6bb1444bfadcf2621ded4b",
"assets/assets/exercise_motion/male/v-ups_side.webp": "a36b237ca06b127e5a859d0be78f26f9",
"assets/assets/exercise_motion/male/wall-handstand-hold_front.webp": "34dd007eeab7f67bba70ac22e9b6b99e",
"assets/assets/exercise_motion/male/wall-handstand-hold_poster.webp": "8159613826bdc8e028868fb81a498d51",
"assets/assets/exercise_motion/male/wall-handstand-hold_side.webp": "53e025ff14a8c1945ba89c85ef02f903",
"assets/assets/exercise_motion/male/wall-sit_front.webp": "75560ebbdbbc084a00ae45ebbb271030",
"assets/assets/exercise_motion/male/wall-sit_poster.webp": "3562cdc391c4818c6489767bef720e67",
"assets/assets/exercise_motion/male/wall-sit_side.webp": "0f60b017565bcde930933b5ba1b977a0",
"assets/assets/exercise_motion/male/wide-push-ups_front.webp": "52d78f208334221570ef4467c496eb1b",
"assets/assets/exercise_motion/male/wide-push-ups_poster.webp": "df96638da638c3684db04f6a2fc0997f",
"assets/assets/exercise_motion/male/wide-push-ups_side.webp": "1f214082c0b8979c406c867743061a6b",
"assets/assets/exercise_motion/male/y-t-w-raises_front.webp": "5fed11ec621bff6b9d8eda32556e2c68",
"assets/assets/exercise_motion/male/y-t-w-raises_poster.webp": "4006016c077414343053263f1e0b53cd",
"assets/assets/exercise_motion/male/y-t-w-raises_side.webp": "60d777d355c0ff78167736b084f5f76d",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "6161d63837bccebfb2ae905ae708b0e2",
"assets/NOTICES": "c352a8a116cd77240ec6fd5dd562755d",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "5edac0e349febf5a7f5c9c42f3b6c74c",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "8900c21cb0660c775f8f6f869badb07b",
"icons/Icon-192.png": "31b4e685da33c8cc43d53ca3860d00ff",
"icons/Icon-512.png": "363c0f2e7c038242d811e5a73c0a5c6a",
"icons/Icon-maskable-192.png": "31b4e685da33c8cc43d53ca3860d00ff",
"icons/Icon-maskable-512.png": "363c0f2e7c038242d811e5a73c0a5c6a",
"index.html": "40fcdf5c78fb34eeadd4b27efc58f9ad",
"/": "40fcdf5c78fb34eeadd4b27efc58f9ad",
"main.dart.js": "77d0877c8c731b79835fd8a170382191",
"manifest.json": "ae3e62af8d8420365e1235d753d3611c",
"version.json": "84e17d26595a7a8a550e61ed0a250fea"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
