import { memo, useRef, useState } from 'react';
import Draggable from 'react-draggable';
import { ichi, ni, san, yon } from './Symbols.jsx';

const locationsFissure = [
    'Flower Garden',
    'Training Area',
    'Stables',
    'Kitchens',
];
const mapNumbers = {
    1: ichi,
    2: ni,
    3: san,
    4: yon,
};
const locationAccompliceItem = {
    spawn: {
        occupation: 'merchant',
        item: 'abacus',
        not: 'flower',
    },
    garden: {
        occupation: 'noble',
        item: 'hat',
        not: 'plum',
    },
    courtyard: {
        occupation: 'garderner',
        item: 'shears',
        not: 'pufferfish',
    },
};
const lastWordItem = {
    plant: ['plum', 'flower'],
    emesis: ['plum', 'pufferfish'],
    paralysis: ['flower', 'pufferfish'],
};
const posterWordItem = {
    mountain: 'horse',
    bird: 'brush',
    fish: 'whisk',
};
const zodiac = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];

const Kowakujo = ({ isKnower, showSolver }) => {
    const [isSideOpen, setIsSideOpen] = useState(false);
    const [hasShard, setHasShard] = useState(false);
    const [locationPaw, setLocationPaw] = useState('');
    const [isBagCooked, setIsBagCooked] = useState(false);
    const [confirmedDead, setConfirmedDead] = useState('');
    const [selectedMasks, setSelectedMasks] = useState([]);
    const [locationAccomplice, setLocationAccomplice] = useState('');
    const [codeClock, setCodeClock] = useState([]);
    const [currentNumbers, setCurrentNumbers] = useState([1, 2, 3, 4]);
    const [locationNumber, setLocationNumber] = useState({
        courtyard: 0,
        stables: 0,
        spawn: 0,
        garden: 0,
    });
    const [flagNumbers, setFlagNumbers] = useState([]);
    const [codeFlag, setCodeFlag] = useState([]);
    const [lastWord, setLastWord] = useState('');
    const [posterWord, setPosterWord] = useState('');
    const [symptomHours, setSymptonHours] = useState(0);
    const [zodiacAnimal, setZodiacAnimal] = useState('');

    const refSideActivities = useRef(null);

    const handleLocationPaw = (location) => {
        setLocationPaw(location);
    };

    const handleSelectMask = (mask) => {
        setSelectedMasks([...selectedMasks, mask]);
    };

    const handleLocationAccomplice = (location) => {
        setLocationAccomplice(location);
    };

    const handlecodeClock = (hour) => {
        setCodeClock([...codeClock, hour]);
    };

    const handleLocationNumber = (location, number) => {
        setCurrentNumbers((prev) => {
            return prev.filter((item) => item !== number);
        });
        setLocationNumber((prev) => {
            return {
                ...prev,
                [location]: codeClock[number - 1],
            }
        });
    };

    const handleFlagNumbers = (number) => {
        setFlagNumbers([...flagNumbers, number]);

        if (flagNumbers.length + 1 === 6) {
            const target = [...Object.values(locationNumber)];
            solveFlags(target, [...flagNumbers, number]);
        };
    };

    const solveFlags = (targetNumbers, numbers) => {
        const fulfillTargets = [];
        const currentNumbers = [...numbers];

        const findFulfillments = (fulfillNumbers, fulfillTarget) => {
            const results = [];

            if (fulfillNumbers.includes(fulfillTarget)) results.push([fulfillTarget]);

            for (let i = 0; i < fulfillNumbers.length; i++) {
                for (let j = i + 1; j < fulfillNumbers.length; j++) {
                    if (fulfillNumbers[i] + fulfillNumbers[j] === fulfillTarget) {
                        results.push([fulfillNumbers[i], fulfillNumbers[j]]);
                    };
                };
            };

            return results;
        };

        for (let num of targetNumbers) {
            const fulfilled = findFulfillments(currentNumbers, num);
            fulfillTargets.push(fulfilled);
        };

        const solveTargets = (targets, targetNumbers) => {
            const result = [];

            const solve = (targetIndex, availableNumbers) => {
                if (targetIndex === targets.length) return true;

                const combinations = targets[targetIndex];

                for (const combination of combinations) {
                    const remainingNumbers = [...availableNumbers];
                    let valid = true;

                    for (const number of combination) {
                        const index = remainingNumbers.indexOf(number);

                        if (index === -1) {
                            valid = false;
                            break;
                        };

                        remainingNumbers.splice(index, 1);
                    };

                    if (!valid) continue;

                    result[targetIndex] = combination;

                    if (solve(targetIndex + 1, remainingNumbers)) return true;
                };

                delete result[targetIndex];

                return false;
            };

            solve(0, targetNumbers);

            return result;
        };

        setCodeFlag(solveTargets(fulfillTargets, currentNumbers));
    };

    const handleSymptomHours = (hour) => {
        const zodiacElement = document.querySelector(`.zodiac-${zodiacAnimal}`);
        const nextElement = zodiacElement.parentElement.children[
            [...zodiacElement.parentElement.children].indexOf(zodiacElement) + hour
        ];
        nextElement.classList.add('dot');

        setSymptonHours(hour);
    };

    return (
        <section className='page'>
            <span className='main-title title-kowakujo'>Kowakujo</span>
            {(isKnower)
                ? <>
                    <div className='title'>
                        <span></span>
                        <span>Paw</span>
                        <span></span>
                    </div>
                    {(locationPaw === '')
                        ? <div className='codes wrap'>
                            {locationsFissure.map((location) => {
                                return <button className='symbol long'
                                    onClick={() => handleLocationPaw(location)}
                                    key={`location-fissure-${location}`}>
                                    {location}
                                </button>
                            })}
                        </div>
                        : <></>}
                    <div className='codes'>
                        <button className='symbol long'>{locationPaw}</button>
                    </div>
                    <div className='title'>
                        <span></span>
                        <span>Mask</span>
                        <span></span>
                    </div>
                    {(selectedMasks.length >= 12)
                        ? <></>
                        : <div className='codes'>
                            <button className='symbol'
                                onClick={() => handleSelectMask('horn')}>
                                <img className='mask'
                                    src='/kowakujo/mask-horn.webp'
                                    alt='Mask horn'
                                    decoding='async'
                                    loading='lazy'/>
                            </button>
                            <button className='symbol'
                                onClick={() => handleSelectMask('red')}>
                                <img className='mask'
                                    src='/kowakujo/mask-red.webp'
                                    alt='Mask red'
                                    decoding='async'
                                    loading='lazy'/>
                            </button>
                            <button className='symbol'
                                onClick={() => handleSelectMask('woman')}>
                                <img className='mask'
                                    src='/kowakujo/mask-woman.webp'
                                    alt='Mask woman'
                                    decoding='async'
                                    loading='lazy'/>
                            </button>
                            <button className='symbol'
                                onClick={() => handleSelectMask('hair')}>
                                <img className='mask'
                                    src='/kowakujo/mask-hair.webp'
                                    alt='Mask hair'
                                    decoding='async'
                                    loading='lazy'/>
                            </button>
                            <button className='symbol'
                                onClick={() => handleSelectMask('oni')}>
                                <img className='mask'
                                    src='/kowakujo/mask-oni.webp'
                                    alt='Mask oni'
                                    decoding='async'
                                    loading='lazy'/>
                            </button>
                        </div>}
                    <div>
                        <div className='codes'>
                            {selectedMasks.slice(0, 3).map((mask, maskIndex) => {
                                return <button className='symbol'
                                    key={`selected-masks-first-${mask}-${maskIndex}`}>
                                    <img className='mask'
                                        src={`/kowakujo/mask-${mask}.webp`}
                                        alt={`Mask ${mask}`}
                                        decoding='async'
                                        loading='lazy'/>
                                </button>
                            })}
                        </div>
                        <div className='codes'>
                            {selectedMasks.slice(3, 7).map((mask, maskIndex) => {
                                return <button className='symbol'
                                    key={`selected-masks-second-${mask}-${maskIndex}`}>
                                    <img className='mask'
                                        src={`/kowakujo/mask-${mask}.webp`}
                                        alt={`Mask ${mask}`}
                                        decoding='async'
                                        loading='lazy'/>
                                </button>
                            })}
                        </div>
                        <div className='codes'>
                            {selectedMasks.slice(7, 12).map((mask, maskIndex) => {
                                return <button className='symbol'
                                    key={`selected-masks-third-${mask}-${maskIndex}`}>
                                    <img className='mask'
                                        src={`/kowakujo/mask-${mask}.webp`}
                                        alt={`Mask ${mask}`}
                                        decoding='async'
                                        loading='lazy'/>
                                </button>
                            })}
                        </div>
                    </div>
                    {!showSolver && (locationAccomplice === '')
                        ? <>
                            <div className='title'>
                                <span></span>
                                <span>Accomplice</span>
                                <span></span>
                            </div>
                            <div className='codes'>
                                <button className='symbol long'
                                    onClick={() => handleLocationAccomplice('spawn')}>Spawn</button>
                                <button className='symbol long'
                                    onClick={() => handleLocationAccomplice('garden')}>Garden</button>
                                <button className='symbol long'
                                    onClick={() => handleLocationAccomplice('courtyard')}>Courtyard</button>
                            </div>
                        </>
                        : <></>}
                    <div className='title'>
                        <span></span>
                        <span>Lights Out</span>
                        <span></span>
                    </div>
                    <div>
                        <div className='codes wrap'>
                            <button className='symbol long'>100</button>
                            <button className='symbol long'>010</button>
                            <button className='symbol long'>001</button>
                            <button className='symbol long'>111</button>
                        </div>
                        <div className='codes wrap'>
                            <button className='symbol long'>1267</button>
                            <button className='symbol long'>123</button>
                            <button className='symbol long'>2347</button>
                            <button className='symbol long'>245</button>
                        </div>
                    </div>
                    {(showSolver)
                        ? <></>
                        : <>
                            {(codeClock.length >= 4)
                                ? <></>
                                : <>
                                    <div className='title'>
                                        <span></span>
                                        <span>Clock</span>
                                        <span></span>
                                    </div>
                                    <div className='codes wrap'>
                                        {[...Array(12).keys()].map((number) => {
                                            return <button className='symbol'
                                                key={`clock-hours-${number}`}
                                                onClick={() => handlecodeClock(number + 1)}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                </>}
                            <div>
                                {(locationNumber.courtyard === 0)
                                    ? <div>
                                        <span>Courtyard:</span>
                                        <div className='codes'>
                                            {currentNumbers.map((number) => {
                                                return <button className='symbols'
                                                    key={`courtyard-symbol-${number}`}
                                                    onClick={() => handleLocationNumber('courtyard', number)}>
                                                    {mapNumbers[number]}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                    : <></>}
                                {(locationNumber.stables === 0)
                                    ? <div>
                                        <span>Stables:</span>
                                        <div className='codes'>
                                            {currentNumbers.map((number) => {
                                                return <button className='symbols'
                                                    key={`stables-symbol-${number}`}
                                                    onClick={() => handleLocationNumber('stables', number)}>
                                                    {mapNumbers[number]}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                    : <></>}
                                {(locationNumber.spawn === 0)
                                    ? <div>
                                        <span>Spawn:</span>
                                        <div className='codes'>
                                            {currentNumbers.map((number) => {
                                                return <button className='symbols'
                                                    key={`spawn-symbol-${number}`}
                                                    onClick={() => handleLocationNumber('spawn', number)}>
                                                    {mapNumbers[number]}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                    : <></>}
                                {(locationNumber.garden === 0)
                                    ? <div>
                                        <span>Garden:</span>
                                        <div className='codes'>
                                            {currentNumbers.map((number) => {
                                                return <button className='symbols'
                                                    key={`garden-symbol-${number}`}
                                                    onClick={() => handleLocationNumber('garden', number)}>
                                                    {mapNumbers[number]}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                    : <></>}
                            </div>
                            <div className='title'>
                                <span></span>
                                <span>Flag</span>
                                <span></span>
                            </div>
                            {(flagNumbers.length >= 6)
                                ? <></>
                                : <div className='codes wrap'>
                                    {[...Array(6).keys()].map((number) => {
                                        return <button className='image flag'
                                            style={{ backgroundImage: `url(/kowakujo/motive/flag-${number + 1}.webp)` }}
                                            onClick={() => handleFlagNumbers(number + 1)}
                                            key={`flag-numbers-${number}`}></button>
                                    })}
                                </div>}
                            <div className='codes wrap'>
                                {Object.entries(locationNumber).map(([location, number], locationIndex) => {
                                    return <div className=''
                                        key={`input-flags-location-${location}`}>
                                        <button className='symbol'
                                            style={{ width: '7rem' }}>
                                            {location.replace(/^./, (char) => char.toUpperCase())}
                                        </button>
                                        <div className='codes'>
                                            {codeFlag[locationIndex]?.map((flag, flagIndex) => {
                                                return <button className='symbol'
                                                    key={`code-flags-flag-${flagIndex}`}>
                                                    {flag}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                })}
                            </div>
                            {(zodiacAnimal === '') || (lastWord === '') || (symptomHours === 0)
                                ? <>
                                    <div className='title'>
                                        <span></span>
                                        <span>Note</span>
                                        <span></span>
                                    </div>
                                    {(zodiacAnimal === '')
                                        ? <div className='codes wrap'>
                                            {(zodiac.map((animal) => {
                                                return <button className='symbol long'
                                                    onClick={() => setZodiacAnimal(animal)}
                                                    key={`zodiac-${animal}`}>
                                                    {animal.replace(/^./, (char) => char.toUpperCase())}
                                                </button>
                                            }))}
                                        </div>
                                        : <></>}
                                    {(lastWord === '')
                                        ? <div className='codes'>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('plant')}>Plant</button>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('emesis')}>Emesis</button>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('paralysis')}>Paralysis</button>
                                        </div>
                                        : <></>}
                                    {(symptomHours === 0)
                                        ? <div>
                                            <span>Hours:</span>
                                            <div className='codes'>
                                                <button className='symbol'
                                                    onClick={() => handleSymptomHours(2)}>2</button>
                                                <button className='symbol'
                                                    onClick={() => handleSymptomHours(3)}>3</button>
                                                <button className='symbol'
                                                    onClick={() => handleSymptomHours(4)}>4</button>
                                            </div>
                                        </div>
                                        : <></>}
                                </>
                                : <></>}
                            {(posterWord === '')
                                ? <>
                                    <div className='title'>
                                        <span></span>
                                        <span>Poster</span>
                                        <span></span>
                                    </div>
                                    {(posterWord === '')
                                        ? <div className='codes'>
                                            <button className='symbol long'
                                                onClick={() => setPosterWord('mountain')}>Mountain</button>
                                            <button className='symbol long'
                                                onClick={() => setPosterWord('bird')}>Bird</button>
                                            <button className='symbol long'
                                                onClick={() => setPosterWord('fish')}>Fish</button>
                                        </div>
                                        : <></>}
                                </>
                                : <></>}
                            <div className='title'>
                                <span></span>
                                <span>Solve</span>
                                <span></span>
                            </div>
                            <div>
                                <div className='big-image poster'></div>
                                <div className='codes fill'
                                    style={{ margin: '0 1rem' }}>
                                    <button className='symbol'>Comb</button>
                                    <button className='symbol'>{locationAccompliceItem[locationAccomplice]?.item.replace(/^./, (char) => char.toUpperCase())}</button>
                                    <button className='symbol'>{lastWordItem[lastWord]?.filter((item) => item === locationAccompliceItem[locationAccomplice]?.not)[0]?.replace(/^./, (char) => char.toUpperCase())}</button>
                                    <button className='symbol'>{posterWordItem[posterWord]?.replace(/^./, (char) => char.toUpperCase())}</button>
                                    <button className='symbol'>Medallion</button>
                                </div>
                            </div>
                            <div className='big-image zodiac'>
                                <span className='zodiac-rat'></span>
                                <span className='zodiac-ox'></span>
                                <span className='zodiac-tiger'></span>
                                <span className='zodiac-rabbit'></span>
                                <span className='zodiac-dragon'></span>
                                <span className='zodiac-snake'></span>
                                <span className='zodiac-horse'></span>
                                <span className='zodiac-goat'></span>
                                <span className='zodiac-monkey'></span>
                                <span className='zodiac-rooster'></span>
                                <span className='zodiac-dog'></span>
                                <span className='zodiac-pig'></span>
                            </div>
                        </>}
                </>
                : <>
                    {(hasShard && isBagCooked)
                        ? <></>
                        : <Draggable nodeRef={refSideActivities}
                            cancel='button, .collapsible'>
                            <div ref={refSideActivities}
                                className={`side-activities ${(isSideOpen) ? 'close' : ''}`}>
                                <span className='collapsible'
                                    onClick={() => setIsSideOpen(!isSideOpen)}>
                                    Side Activities
                                </span>
                                <ul className='side-activity-list'>
                                    {(!hasShard)
                                        ? <li>
                                            <div className='side-activity'>
                                                <span>Explosive when Lava is Hard</span>
                                                <button className='symbol answer'
                                                    onClick={() => setHasShard(true)}>Done</button>
                                            </div>
                                        </li>
                                        : <></>}
                                    {(!isBagCooked)
                                        ? <li>
                                            <div className='side-activity'>
                                                <span>Is Pouch Cooked?</span>
                                                <button className='symbol answer'
                                                    onClick={() => setIsBagCooked(true)}>Yes</button>
                                            </div>
                                        </li>
                                        : <></>}
                                </ul>
                            </div>
                        </Draggable>}
                    <div className='popup'>
                        <span className='title'>Useful Augments</span>
                        <div className='banner'>
                            <img className='field-upgrade'
                                src='field-upgrades/tesla-storm.webp'
                                alt='Field upgrade tesla storm'
                                decoding='async'
                                loading='lazy'/>
                            <span className='tesla-storm'>Tesla Storm - Haywire</span>
                            <img className='field-upgrade'
                                src='field-upgrades/tesla-storm.webp'
                                alt='Field upgrade tesla storm'
                                decoding='async'
                                loading='lazy'/>
                        </div>
                    </div>
                    {/* Starting Room */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Starting Room</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/starting-room/spawn.webp'
                            alt='Spawn'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Tips & Tricks</span>
                            <div></div>
                        </div>
                        <ul>
                            <li>
                                <span className='optional'>[Optional] </span>
                                For Later Steps, Look for
                                <span className='impact'> Impact </span>
                                —
                                <span className='semtex'> Semtex </span>
                                —
                                <span className='c4'> C4 </span>
                            </li>
                        </ul>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li><span className='optional'>[Optional]</span> Grab Carrot [1/4]</li>
                            <img className='big-image'
                                src='/kowakujo/starting-room/carrot-1.webp'
                                alt='Carrot 1'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Staging Area</li>
                            <img className='big-image'
                                src='/kowakujo/starting-room/bell-1.webp'
                                alt='Bell 1'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Bell</li>
                            <li>Travel to Stables</li>
                            <img className='big-image'
                                src='/kowakujo/starting-room/bell-2.webp'
                                alt='Bell 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Bell</li>
                            <li>
                                <span className='note-bag'>Use Explosive on Ceramic when Lava is Hard</span>
                                <button className='symbol long'
                                    onClick={() => setHasShard(true)}>Done</button>
                            </li>
                            <li><span className='note-rocks'>Shoot Floating Rocks When They Pass</span></li>
                            <li>Travel to Training Area</li>
                            <img className='big-image'
                                src='/kowakujo/starting-room/bell-3.webp'
                                alt='Bell 3'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Bell</li>
                        </ol>
                    </div>
                    {/* Capture the Flag 1/2 */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Capture the Flag 1/2</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/capture-the-flag-1-2/flag-1.webp'
                            alt='Flag 1'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Capture Flag</li>
                            <li>Travel to Spawn</li>
                            <li>Travel to Gate House</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-1-2/statue-1.webp'
                                alt='Statue 1'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Cat Statue</li>
                            <li>Travel to Garden</li>
                        </ol>
                    </div>
                    {/* Capture the Flag 2/2 */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Capture the Flag 2/2</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/capture-the-flag-2-2/flower.webp'
                            alt='Flower'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                                <div className='note'>
                                    <span>[</span>
                                    <div className='subnote'>
                                        <span>Garden</span>
                                        <span className='normal'>=</span>
                                        <span>Flower Garden</span>
                                    </div>
                                    <span>]</span>
                                </div>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Grab Flower</li>
                            <li><span className='optional'>[Optional]</span> Grab Carrot [2/4]</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/carrot-2.webp'
                                alt='Carrot 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Kitchens</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/statue-2.webp'
                                alt='Statue 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Cat Statue</li>
                            <li>Grab Upgrade Cat Bomb Part [1/3]</li>
                            <li>Melee Apple</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/apple.webp'
                                alt='Apple'
                                decoding='async'
                                loading='lazy'/>
                            <li><span className='optional'>[Optional]</span> Grab Carrot [3/4]</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/carrot-3.webp'
                                alt='Carrot 3'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Upgrade Cat Bomb Part [2/3]</li>
                            <li>Capture Flag</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/flag-2.webp'
                                alt='Flag 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Courtyard</li>
                            <img className='big-image'
                                src='/kowakujo/capture-the-flag-2-2/door.webp'
                                alt='Door'
                                decoding='async'
                                loading='lazy'/>
                            <li>Open Door</li>
                            <li>Travel to Storage Rooms</li>
                        </ol>
                    </div>
                    {/* Power */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Power</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/power/phd.webp'
                            alt='PHD'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                                <div className='note'>
                                    <span>[</span>
                                    <div className='subnote'>
                                        <span>PHD</span>
                                        <span className='normal'>=</span>
                                        <span>PHD Flopper</span>
                                    </div>
                                    <div className='subnote'>
                                        <span>PAP</span>
                                        <span className='normal'>=</span>
                                        <span>Pack-a-Punch</span>
                                    </div>
                                    <span>]</span>
                                </div>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>
                                <div className='image-list'>
                                    <span>Buy PHD</span>
                                    <img className='perk'
                                        src='/perks/phd-flopper.webp'
                                        alt='Perk phd flopper'
                                        decoding='async'
                                        loading='lazy'/>
                                </div>
                            </li>
                            <li>Travel to Workshop</li>
                            <img className='big-image'
                                src='/kowakujo/power/doll-1.webp'
                                alt='Doll 1'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Doll</li>
                            <li><span className='optional'>[Optional]</span> Grab Carrot [4/4]</li>
                            <img className='big-image'
                                src='/kowakujo/power/carrot-4.webp'
                                alt='Carrot 4'
                                decoding='async'
                                loading='lazy'/>
                            <li>Check for Doll</li>
                            <li>Travel to War Room</li>
                            <img className='big-image'
                                src='/kowakujo/power/cat-bomb.webp'
                                alt='Cat bomb'
                                decoding='async'
                                loading='lazy'/>
                            <li>Craft Cat Bomb</li>
                            <li>Travel to Shogun's Sanctum</li>
                            <img className='big-image'
                                src='/kowakujo/power/pap-door.webp'
                                alt='PAP door'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Ceramic and Paper</li>
                            <li>Kill Oni and Grab Dropped Part</li>
                            <li>Open Door</li>
                            <li>Fill Seed</li>
                            <img className='big-image'
                                src='/kowakujo/power/seed.webp'
                                alt='Seed'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Tenshu Entrance</li>
                            <img className='big-image'
                                src='/kowakujo/power/upgrade-3.webp'
                                alt='Upgrade 3'
                                decoding='async'
                                loading='lazy'/>
                            <li>Reload at Arrow Spot</li>
                            <li>Grab Upgrade Cat Bomb Part [3/3]</li>
                            <li>Travel to War Room</li>
                            <img className='big-image'
                                src='/kowakujo/power/cat-bomb.webp'
                                alt='Cat bomb'
                                decoding='async'
                                loading='lazy'/>
                            <li>Upgrade Cat Bomb</li>
                        </ol>
                    </div>
                    {/* Animal Violence */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Animal Violence</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/animal-violence/cage.webp'
                            alt='Cage'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Use PHD Bellow Cage</li>
                            <li>Grab Cage</li>
                            <li>Throw Cage in Lava</li>
                            <li>Look for Fissure</li>
                            {(locationPaw === '')
                                ? <>
                                    <li>Where is Fissure?</li>
                                    <div className='codes wrap'>
                                        {locationsFissure.map((location) => {
                                            return <button className='symbol long'
                                                onClick={() => handleLocationPaw(location)}
                                                key={`location-fissure-${location}`}>
                                                {location}
                                            </button>
                                        })}
                                    </div>
                                </>
                                : <></>}
                            <li>
                                <div className='image-list'>
                                    <span>Buy Death Perception</span>
                                    <img className='perk'
                                        src='/perks/death-perception.webp'
                                        alt='Perk death perception'
                                        decoding='async'
                                        loading='lazy'/>
                                </div>
                            </li>
                            <li>Spill Blood on Paw Prints</li>
                            {(locationPaw === '')
                                ? <></>
                                : <div className='side-activity horizontal'>
                                    <img className='big-image fill'
                                        src={`/kowakujo/animal-violence/paw-${locationPaw.replace(/\s/, '-').toLowerCase()}.webp`}
                                        alt='Cage'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill big'>
                                        {locationPaw}
                                    </button>
                                </div>}
                            <li>Kill Abomination</li>
                            <li>Ping Cat</li>
                            <li>Sneakily Grab Cat</li>
                            <ul>
                                <li>Crouch Walk</li>
                                <li>Don't Shoot</li>
                                <li>Don't Use Equipment</li>
                                <li>Don't Step on Red Boards</li>
                            </ul>
                            <div className='codes'>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/animal-violence/cat-spot-training-area.webp'
                                        alt='Cat spot kitchens'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Training Area</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/animal-violence/cat-spot-kitchens-2.webp'
                                        alt='Cat spot kitchens 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Kitchens</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/animal-violence/cat-spot-kitchens.webp'
                                        alt='Cat spot kitchens'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Kitchens</button>
                                </div>
                            </div>
                            <li>Travel to Shogun's Sanctum</li>
                            <li>Put Cat in Cube</li>
                            <li>Melee Cube After Every Pulse</li>
                            <li>
                                Grab
                                <span className='high-value-weapon'> Wonder Weapon</span>
                            </li>
                        </ol>
                    </div>
                    {/* Light the Way */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Light the Way</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/light-the-way/entrance.webp'
                            alt='Entrance'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Quickly Light Lanterns by Shooting <span className='high-value-weapon'>Wonder Weapon</span> [11]</li>
                            <div className='codes wrap'>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-1.webp'
                                        alt='Lantern 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Tenshu Entrance</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-2-3.webp'
                                        alt='Lantern 2 and 3'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Courtyard</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-4.webp'
                                        alt='Lantern 4'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Kitchens</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-5.webp'
                                        alt='Lantern 5'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Garden</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-6.webp'
                                        alt='Lantern 6'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Gatehouse</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-7.webp'
                                        alt='Lantern 7'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Spawn</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-8.webp'
                                        alt='Lantern 8'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Staging Area</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-9.webp'
                                        alt='Lantern 9'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Stables</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-10.webp'
                                        alt='Lantern 10'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Training Area</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/light-the-way/lantern-11.webp'
                                        alt='Lantern 11'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Tea Garden</button>
                                </div>
                            </div>
                            <li>Get Pouch by Charged Shot <span className='high-value-weapon'>Wonder Weapon</span></li>
                            <img className='big-image'
                                src='/kowakujo/light-the-way/pouch.webp'
                                alt='Lantern 1'
                                decoding='async'
                                loading='lazy'/>
                            <li><span className='note-bag'>When Fissure Appears, Stand In It to Cook Pouch</span></li>
                            <li>Travel to War Room</li>
                            <li className='note-dead'>HE'S DEAD</li>
                            {(confirmedDead === '')
                                ? <div className='codes'>
                                    <button className='symbol'
                                        onClick={() => setConfirmedDead('(˶ㅠ︿ㅠ)')}>Uh oh</button>
                                    <button className='symbol'
                                        onClick={() => setConfirmedDead('?')}>Yippee!</button>
                                </div>
                                : <span>{confirmedDead}</span>}
                        </ol>
                    </div>
                    {/* Mask */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Mask</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/mask/kite.webp'
                            alt='Kite'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Use Kite and Hold Right</li>
                            <img className='big-image'
                                src='/kowakujo/mask/kite-mask.webp'
                                alt='Kite'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Mask when Flying Pass</li>
                            <li>Kite Back</li>
                            <li>Travel to Storage Rooms</li>
                            <img className='big-image'
                                src='/kowakujo/mask/mask.webp'
                                alt='Mask'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Mask</li>
                            <li>Play Simon Says by Interacting with Mask every Round</li>
                            <li>What Masks?</li>
                            {(selectedMasks.length >= 12)
                                ? <></>
                                : <div className='codes'>
                                    <button className='symbol'
                                        onClick={() => handleSelectMask('horn')}>
                                        <img className='mask'
                                            src='/kowakujo/mask-horn.webp'
                                            alt='Mask horn'
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                    <button className='symbol'
                                        onClick={() => handleSelectMask('red')}>
                                        <img className='mask'
                                            src='/kowakujo/mask-red.webp'
                                            alt='Mask red'
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                    <button className='symbol'
                                        onClick={() => handleSelectMask('woman')}>
                                        <img className='mask'
                                            src='/kowakujo/mask-woman.webp'
                                            alt='Mask woman'
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                    <button className='symbol'
                                        onClick={() => handleSelectMask('hair')}>
                                        <img className='mask'
                                            src='/kowakujo/mask-hair.webp'
                                            alt='Mask hair'
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                    <button className='symbol'
                                        onClick={() => handleSelectMask('oni')}>
                                        <img className='mask'
                                            src='/kowakujo/mask-oni.webp'
                                            alt='Mask oni'
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                </div>}
                            <li>Round 1</li>
                            <div className='codes'>
                                {selectedMasks.slice(0, 3).map((mask, maskIndex) => {
                                    return <button className='symbol'
                                        key={`selected-masks-first-${mask}-${maskIndex}`}>
                                        <img className='mask'
                                            src={`/kowakujo/mask-${mask}.webp`}
                                            alt={`Mask ${mask}`}
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                })}
                            </div>
                            <li>Round 2</li>
                            <div className='codes'>
                                {selectedMasks.slice(3, 7).map((mask, maskIndex) => {
                                    return <button className='symbol'
                                        key={`selected-masks-second-${mask}-${maskIndex}`}>
                                        <img className='mask'
                                            src={`/kowakujo/mask-${mask}.webp`}
                                            alt={`Mask ${mask}`}
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                })}
                            </div>
                            <li>Round 3</li>
                            <div className='codes'>
                                {selectedMasks.slice(7, 12).map((mask, maskIndex) => {
                                    return <button className='symbol'
                                        key={`selected-masks-third-${mask}-${maskIndex}`}>
                                        <img className='mask'
                                            src={`/kowakujo/mask-${mask}.webp`}
                                            alt={`Mask ${mask}`}
                                            decoding='async'
                                            loading='lazy'/>
                                    </button>
                                })}
                            </div>
                            <li>Interact with Blue Mask</li>
                            <li>Get Suspect Items by Shooting [3]</li>
                            <div className='codes'>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/mask/suspect-1.webp'
                                        alt='Suspect 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Workshop</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/mask/suspect-2.webp'
                                        alt='Suspect 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Onsen Baths</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/kowakujo/mask/suspect-3.webp'
                                        alt='Suspect 3'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Collapsed Study</button>
                                </div>
                            </div>
                            <li>Travel to Meditation Room</li>
                            <img className='big-image'
                                src='/kowakujo/mask/evidence-table.webp'
                                alt='Evidence table'
                                decoding='async'
                                loading='lazy'/>
                            <li>Interact with Shelf then Table</li>
                        </ol>
                    </div>
                    {/* Accomplice */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Accomplice</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/accomplice/coin.webp'
                            alt='Coin'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                                <div className='note'>
                                    <span>[</span>
                                    <div className='subnote'>
                                        <span>Garden</span>
                                        <span className='normal'>=</span>
                                        <span>Flower Garden</span>
                                    </div>
                                    <span>]</span>
                                </div>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Get Coin on Mystery Box</li>
                            <ul>
                                <li>If Coin Is Not on Intial Mystery Box, Open Once Until Teddy Bear</li>
                                <li>Next Box Will Have Coin</li>
                                <li>Throw Cat Bomb on Mystery Box and Open</li>
                            </ul>
                            <li>Travel to Spawn</li>
                            <li>Interact with Coin Purse</li>
                            <li>Grab a Bucket and Fill with Water</li>
                            <ul>
                                <li>Walk While Holding Water Bucket</li>
                                <li>Don't Touch Lava</li>
                                <li>Don't Get Hit</li>
                            </ul>
                            <div className='codes wrap'>
                                <div className='side-activity horizontal'>
                                    <img className='medium-image'
                                        src='/kowakujo/accomplice/bucket-onsen.webp'
                                        alt='Bucket onsen'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Onsen</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='medium-image'
                                        src='/kowakujo/accomplice/bucket-cafe.webp'
                                        alt='Bucket cafe'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Cat Cafe</button>
                                </div>
                            </div>
                            <li>Travel to Garden</li>
                            <li>Water Plants [3]</li>
                            <img className='big-image'
                                src='/kowakujo/accomplice/plant-1-2.webp'
                                alt='Plant 1 and 2'
                                decoding='async'
                                loading='lazy'/>
                            <img className='big-image'
                                src='/kowakujo/accomplice/plant-3.webp'
                                alt='Plant 3'
                                decoding='async'
                                loading='lazy'/>
                            <li>Kill Gardener</li>
                            <ul>
                                <li>Shoot Regenerating Plants if Invulnerable [2]</li>
                            </ul>
                            <img className='big-image'
                                src='/kowakujo/accomplice/glowing-plant.webp'
                                alt='Glowing plant'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Shears</li>
                            <li>Travel to Kitchens</li>
                            <li>Activate Apple Zombie</li>
                            <li>Bring to Staging Area</li>
                            <li>Kill in Front of Window</li>
                            <img className='big-image'
                                src='/kowakujo/accomplice/window.webp'
                                alt='Window'
                                decoding='async'
                                loading='lazy'/>
                            <li>Kill Merchant</li>
                            <li>Grab Abacus</li>
                            <li>Travel to Training Area</li>
                            <img className='big-image'
                                src='/kowakujo/accomplice/decoy.webp'
                                alt='Decoy'
                                decoding='async'
                                loading='lazy'/>
                            <li>Throw Decoys at Each Window [3]</li>
                            <li>Kill Noble</li>
                            <ul>
                                <li>Throw Grenades Back at Noble</li>
                            </ul>
                            <li>Grab Hat</li>
                            <li>Interact with Shelf then Table</li>
                            <li>Travel to Storage Rooms</li>
                        </ol>
                    </div>
                    {/* Poison */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Poison</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/poison/scroll.webp'
                            alt='Scroll'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Melee Scrolls</li>
                            <li>Solve Lights Out</li>
                            <ul>
                                <li>Shooting Scroll Flips All Scrolls Around It</li>
                                <li>Goal is Unflip All Scrolls</li>
                                <li>Shoot Beneath Every Flipped Scroll Until Last Row</li>
                                <li>Turn Last Row Into Combination of 1 and 0</li>
                                <div className='codes wrap'>
                                    <button className='symbol long'>1</button>
                                    <button className='symbol long'>2</button>
                                </div>
                                <div className='codes wrap'>
                                    <button className='symbol long'>Scroll Flipped</button>
                                    <button className='symbol long'>Scroll Unflipped</button>
                                </div>
                                <li>Solve Code Combination</li>
                                <div className='codes wrap'>
                                    <button className='symbol long'>100</button>
                                    <button className='symbol long'>010</button>
                                    <button className='symbol long'>001</button>
                                    <button className='symbol long'>111</button>
                                </div>
                                <div className='codes wrap'>
                                    <button className='symbol long'>1267</button>
                                    <button className='symbol long'>123</button>
                                    <button className='symbol long'>2347</button>
                                    <button className='symbol long'>245</button>
                                </div>
                                <li>Shoot Scrolls According to Combination Code</li>
                                <li>Examples</li>
                                <div className='codes wrap'>
                                    <button className='symbol long'>Code</button>
                                    <button className='symbol long'>100</button>
                                    <button className='symbol long'>110</button>
                                </div>
                                <div className='codes wrap'>
                                    <button className='symbol long'>Scroll</button>
                                    <button className='symbol long'>1267</button>
                                    <button className='symbol long'>367</button>
                                </div>
                            </ul>
                            <li>Grab Pestle and Paper</li>
                            <li>Travel to Courtyard</li>
                            <li>Use Trap</li>
                            <img className='big-image'
                                src='/kowakujo/poison/trap-courtyard.webp'
                                alt='Trap courtyard'
                                decoding='async'
                                loading='lazy'/>
                            <li>Get 20~ Kills with Trap and Interact with Ghost</li>
                            <img className='big-image'
                                src='/kowakujo/poison/trap-ghost-courtyard.webp'
                                alt='Trap ghost courtyard'
                                decoding='async'
                                loading='lazy'/>
                            {(locationAccomplice === '')
                                ? <div>
                                    <li>Based on Dialogue, Was there Activity?</li>
                                    <div className='codes'>
                                        <button className='symbol long'
                                            onClick={() => handleLocationAccomplice('courtyard')}>Yes</button>
                                        <button className='symbol long'
                                            onClick={(event) => event.currentTarget.parentElement.parentElement.remove()}>No</button>
                                    </div>
                                </div>
                                : <></>}
                            <li>Travel to Kitchens</li>
                            <img className='big-image'
                                src='/kowakujo/poison/bowl.webp'
                                alt='Bowl'
                                decoding='async'
                                loading='lazy'/>
                            <li>Put Pestle in Bowl</li>
                            <li>Get Toxic Kills</li>
                            <ul>
                                <li><span className='high-value-weapon'>Wonder Weapon</span> Charged Shot</li>
                                <li>
                                    <div className='image-list'>
                                        <span>Brain Rot</span>
                                        <img className='ammo-mod'
                                            src='/ammo-mods/brain-rot.webp'
                                            alt='Ammo mod brain rot'
                                            decoding='async'
                                            loading='lazy'/>
                                    </div>
                                </li>
                            </ul>
                            <li>Interact with Blue Bowl</li>
                            <li>Get Plum</li>
                            <ul>
                                <li>Melee Plum</li>
                                <li>Jump on Dropped Plum [3]</li>
                            </ul>
                            <li>Grab Pufferfish</li>
                            {(!isBagCooked)
                                ? <>
                                    <li className='parent-note-bag'>
                                        <span className='note-bag'>
                                            !!!!!! POUCH IS NOT COOKED !!!!!!
                                        </span>
                                        {[...Array(10).keys()].map((number) => {
                                            return <span className='note-bag'
                                                key={`cook-the-bag-${number}`}>
                                                !!!!!!!!!! COOK THE POUCH !!!!!!!!!!
                                            </span>
                                        })}
                                        <span className='note-bag'>
                                            !!!!!! POUCH IS NOT COOKED !!!!!!
                                        </span>
                                        <div className='codes'>
                                            <button className='symbol'
                                                style={{ width: '21.8rem' }}
                                                onClick={() => setIsBagCooked(true)}>
                                                OKAY IT'S DONE
                                            </button>
                                        </div>
                                    </li>
                                </>
                                : <></>}
                            <li>Melee Cherry Blossom Tree Until Pink</li>
                            <ul>
                                <li>Don't Get Hit</li>
                            </ul>
                            <li>Travel to Tenshu Entrance</li>
                            <img className='big-image'
                                src='/kowakujo/poison/pot.webp'
                                alt='Pot'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Flower and Ash in Pot</li>
                            <li>Create Tornado Near Pot by Running in Circles</li>
                            <li>Interact with Shelf then Table</li>
                        </ol>
                    </div>
                    {/* Location */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Location</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/location/ceramic.webp'
                            alt='Scroll'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            <li>Grab Ceramic</li>
                            <li>Travel to Tea Garden</li>
                            <img className='big-image'
                                src='/kowakujo/location/bowl.webp'
                                alt='Bowl'
                                decoding='async'
                                loading='lazy'/>
                            <li>Craft Bowl</li>
                            <li>Interact with Blue Bowl</li>
                            <li>Grab Bowl</li>
                            <li>Travel to Cat Cafe</li>
                            <img className='big-image'
                                src='/kowakujo/location/tray-cafe.webp'
                                alt='Tray cafe'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place and Protect Bowl on Tray</li>
                            <li>Grab Whisk and Bowl</li>
                            <li>Travel to Collapsing Study</li>
                            <img className='big-image'
                                src='/kowakujo/location/tray-study.webp'
                                alt='Tray study'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place and Protect Bowl on Tray</li>
                            <li>Grab Brush and Bowl</li>
                            <li>Travel to War Room</li>
                            <img className='big-image'
                                src='/kowakujo/location/tray-war.webp'
                                alt='Tray war'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place and Protect Bowl on Tray</li>
                            <li>Kill <span className='high-value-target'>Hellhound</span></li>
                            <li>Grab Horse</li>
                            <li>Interact with Shelf then Table</li>
                            <li>Travel to Storage Rooms</li>
                        </ol>
                    </div>
                    {/* Motive */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Motive</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/motive/clock.webp'
                            alt='Clock'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Steps</span>
                            <div></div>
                        </div>
                        <ol>
                            {(!hasShard)
                                ? <div className='parent-note-bag'>
                                    <span className='note-bag'>
                                        !!!!!!!!!!!!!!!!!!!!!! MISSING CERAMIC !!!!!!!!!!!!!!!!!!!!!!
                                    </span>
                                    {[...Array(10).keys()].map((number) => {
                                        return  <span className='note-bag'
                                            key={`missing-ceramic-${number}`}>
                                            !!! EXPLOSIVE WHEN LAVA IS HARD AT STABLES !!!
                                        </span>
                                    })}
                                    <span className='note-bag'>
                                        !!!!!!!!!!!!!!!!!!!!!! MISSING CERAMIC !!!!!!!!!!!!!!!!!!!!!!
                                    </span>
                                    <div className='codes'>
                                        <button className='symbol'
                                            style={{ width: '40rem' }}
                                            onClick={() => setHasShard(true)}>
                                            OKAY IT'S DONE
                                        </button>
                                    </div>
                                </div>
                                : <></>}
                            <li>Interact with Clock</li>
                            {(codeClock.length >= 4)
                                ? <></>
                                : <>
                                    <li>What Hours are Shown?</li>
                                    <div className='codes wrap'>
                                        {[...Array(12).keys()].map((number) => {
                                            return <button className='symbol'
                                                key={`clock-hours-${number}`}
                                                onClick={() => handlecodeClock(number + 1)}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                </>}
                            <li>Travel to Courtyard</li>
                            <img className='big-image'
                                src='/kowakujo/motive/symbol-courtyard.webp'
                                alt='Symbol courtyard'
                                decoding='async'
                                loading='lazy'/>
                            {(locationNumber.courtyard === 0)
                                ? <>
                                    <li>What Symbol?</li>
                                    <div className='codes'>
                                        {currentNumbers.map((number) => {
                                            return <button className='symbols'
                                                key={`courtyard-symbol-${number}`}
                                                onClick={() => handleLocationNumber('courtyard', number)}>
                                                {mapNumbers[number]}
                                            </button>
                                        })}
                                    </div>
                                </>
                                : <></>}
                            <li>Travel to Stables</li>
                            <img className='big-image'
                                src='/kowakujo/motive/symbol-stables.webp'
                                alt='Symbol stables'
                                decoding='async'
                                loading='lazy'/>
                            {(locationNumber.stables === 0)
                                ? <>
                                    <li>What Symbol?</li>
                                    <div className='codes'>
                                        {currentNumbers.map((number) => {
                                            return <button className='symbols'
                                                key={`stables-symbol-${number}`}
                                                onClick={() => handleLocationNumber('stables', number)}>
                                                {mapNumbers[number]}
                                            </button>
                                        })}
                                    </div>
                                </>
                                : <></>}
                            <li>Travel to Spawn</li>
                            <img className='big-image'
                                src='/kowakujo/motive/symbol-spawn.webp'
                                alt='Symbol spawn'
                                decoding='async'
                                loading='lazy'/>
                            {(locationNumber.spawn === 0)
                                ? <>
                                    <li>What Symbol?</li>
                                    <div className='codes'>
                                        {currentNumbers.map((number) => {
                                            return <button className='symbols'
                                                key={`spawn-symbol-${number}`}
                                                onClick={() => handleLocationNumber('spawn', number)}>
                                                {mapNumbers[number]}
                                            </button>
                                        })}
                                    </div>
                                </>
                                : <></>}
                            <li>Travel to Garden</li>
                            <img className='big-image'
                                src='/kowakujo/motive/symbol-garden.webp'
                                alt='Symbol garden'
                                decoding='async'
                                loading='lazy'/>
                            {(locationNumber.garden === 0)
                                ? <>
                                    <li>What Symbol?</li>
                                    <div className='codes'>
                                        {currentNumbers.map((number) => {
                                            return <button className='symbols'
                                                key={`garden-symbol-${number}`}
                                                onClick={() => handleLocationNumber('garden', number)}>
                                                {mapNumbers[number]}
                                            </button>
                                        })}
                                    </div>
                                </>
                                : <></>}
                            <li>Get and Complete Assault Wave</li>
                            <li>During Assault Wave, Use Trap</li>
                            <img className='big-image'
                                src='/kowakujo/motive/trap-spawn.webp'
                                alt='Trap spawn'
                                decoding='async'
                                loading='lazy'/>
                            <li>Get 20~ Kills with Trap and Interact with Ghost</li>
                            <img className='big-image'
                                src='/kowakujo/motive/trap-ghost-spawn.webp'
                                alt='Trap ghost spawn'
                                decoding='async'
                                loading='lazy'/>
                            {(locationAccomplice === '')
                                ? <div>
                                    <li>Based on Dialogue, Was there Activity?</li>
                                    <div className='codes'>
                                        <button className='symbol long'
                                            onClick={() => handleLocationAccomplice('spawn')}>Yes</button>
                                        <button className='symbol long'
                                            onClick={() => handleLocationAccomplice('garden')}>No</button>
                                    </div>
                                </div>
                                : <></>}
                            <li>When Assault Wave Finishes, Travel to Staging Area</li>
                            {(flagNumbers.length >= 6)
                                ? <></>
                                : <>
                                    <li>What Flags?</li>
                                    <div className='codes wrap'>
                                        {[...Array(6).keys()].map((number) => {
                                            return <button className='image flag'
                                                style={{ backgroundImage: `url(/kowakujo/motive/flag-${number + 1}.webp)` }}
                                                onClick={() => handleFlagNumbers(number + 1)}
                                                key={`flag-numbers-${number}`}></button>
                                        })}
                                    </div>
                                </>}
                            <li>Grab and Place Flags</li>
                            <div className='codes wrap'>
                                {Object.entries(locationNumber).map(([location, number], locationIndex) => {
                                    return <div className=''
                                        key={`input-flags-location-${location}`}>
                                        <button className='symbol'
                                            style={{ width: '7rem' }}>
                                            {location.replace(/^./, (char) => char.toUpperCase())}
                                        </button>
                                        <div className='codes'>
                                            {codeFlag[locationIndex]?.map((flag, flagIndex) => {
                                                return <button className='symbol'
                                                    key={`code-flags-flag-${flagIndex}`}>
                                                    {flag}
                                                </button>
                                            })}
                                        </div>
                                    </div>
                                })}
                            </div>
                            <li>Travel to Storage Rooms</li>
                            <li>Grab Medallion from Clock</li>
                            <li>Interact wtih Evidence Table</li>
                        </ol>
                    </div>
                    {/* Solve */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Solve</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/kowakujo/solve/incense-left.webp'
                            alt='Incense left'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <span>Tips & Tricks</span>
                            <div></div>
                        </div>
                        <ul>
                            <li>Using Left Incense Push Zombies Away</li>
                        </ul>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                                <div className='note'>
                                    <span>[</span>
                                    <div className='subnote'>
                                        <span>PAP</span>
                                        <span className='normal'>=</span>
                                        <span>Pack-a-Punch</span>
                                    </div>
                                    <span>]</span>
                                </div>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Interact with Far Left Note</li>
                            <img className='big-image'
                                src='/kowakujo/solve/note-left.webp'
                                alt='Note left'
                                decoding='async'
                                loading='lazy'/>
                            <ul>
                                {(zodiacAnimal === '')
                                    ? <>
                                        <li>What is Time of Death?</li>
                                        <div className='codes wrap'>
                                            {(zodiac.map((animal) => {
                                                return <button className='symbol long'
                                                    onClick={() => setZodiacAnimal(animal)}
                                                    key={`zodiac-${animal}`}>
                                                    {animal.replace(/^./, (char) => char.toUpperCase())}
                                                </button>
                                            }))}
                                        </div>
                                    </>
                                    : <></>}
                                {(lastWord === '')
                                    ? <>
                                        <li>What is Last Word?</li>
                                        <div className='codes'>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('plant')}>Plant</button>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('emesis')}>Emesis</button>
                                            <button className='symbol long'
                                                onClick={() => setLastWord('paralysis')}>Paralysis</button>
                                        </div>
                                    </>
                                    : <></>}
                            </ul>
                            <li>Interact with Far Right Note</li>
                            <img className='big-image'
                                src='/kowakujo/solve/note-right.webp'
                                alt='Note right'
                                decoding='async'
                                loading='lazy'/>
                            {(symptomHours === 0)
                                ? <ul>
                                    <li>What are Symptom Hours for {lastWordItem[lastWord]?.filter((item) => item === locationAccompliceItem[locationAccomplice]?.not)[0]?.replace(/^./, (char) => char.toUpperCase())}?</li>
                                    <div className='codes'>
                                        <button className='symbol'
                                            onClick={() => handleSymptomHours(2)}>2</button>
                                        <button className='symbol'
                                            onClick={() => handleSymptomHours(3)}>3</button>
                                        <button className='symbol'
                                            onClick={() => handleSymptomHours(4)}>4</button>
                                    </div>
                                </ul>
                                : <></>}
                            {(posterWord === '')
                                ? <>
                                    <li>What is On Poster?</li>
                                    <img className='big-image'
                                        src='/kowakujo/solve/poster.webp'
                                        alt='Poster'
                                        decoding='async'
                                        loading='lazy'/>
                                    <div className='codes fill'
                                        style={{ margin: '0 1rem 1rem' }}>
                                        <button className='symbol long'
                                            onClick={() => setPosterWord('mountain')}>Mountain</button>
                                        <button className='symbol long'
                                            onClick={() => setPosterWord('bird')}>Bird</button>
                                        <button className='symbol long'
                                            onClick={() => setPosterWord('fish')}>Fish</button>
                                    </div>
                                </>
                                : <></>}
                            <li>Grab and Place Parts</li>
                            <div className='big-image poster'></div>
                            <div className='codes fill'
                                style={{ margin: '1rem' }}>
                                <button className='symbol'>Comb</button>
                                <button className='symbol'>{locationAccompliceItem[locationAccomplice]?.item.replace(/^./, (char) => char.toUpperCase())}</button>
                                <button className='symbol'>{lastWordItem[lastWord]?.filter((item) => item === locationAccompliceItem[locationAccomplice]?.not)[0]?.replace(/^./, (char) => char.toUpperCase())}</button>
                                <button className='symbol'>{posterWordItem[posterWord]?.replace(/^./, (char) => char.toUpperCase())}</button>
                                <button className='symbol'>Medallion</button>
                            </div>
                            <li>Go to Zodiac Wheel</li>
                            <img className='big-image'
                                src='/kowakujo/solve/zodiac.webp'
                                alt='Zodiac'
                                decoding='async'
                                loading='lazy'/>
                            <li>Interact to Move Hand</li>
                            <div className='big-image zodiac'>
                                <span className='zodiac-rat'></span>
                                <span className='zodiac-ox'></span>
                                <span className='zodiac-tiger'></span>
                                <span className='zodiac-rabbit'></span>
                                <span className='zodiac-dragon'></span>
                                <span className='zodiac-snake'></span>
                                <span className='zodiac-horse'></span>
                                <span className='zodiac-goat'></span>
                                <span className='zodiac-monkey'></span>
                                <span className='zodiac-rooster'></span>
                                <span className='zodiac-dog'></span>
                                <span className='zodiac-pig'></span>
                            </div>
                            <li>Use Right Incense</li>
                            <li>Follow Orange Orb</li>
                            <li>Interact with Orange Orb</li>
                            <li>Kill <span className='high-value-target'>Onryo</span></li>
                            <ul>
                                <li>
                                    <div className='image-list'>
                                        <span>Tesla Storm with Haywire Helps</span>
                                        <img className='field-upgrade'
                                            src='/field-upgrades/tesla-storm.webp'
                                            alt='Field upgrade tesla storm'
                                            decoding='async'
                                            loading='lazy'/>
                                    </div>
                                </li>
                            </ul>
                            <li>Interact with Flag in PAP Room to Start Boss Fight</li>
                        </ol>
                    </div>
                </>}
        </section>
    );
};

export default memo(Kowakujo);