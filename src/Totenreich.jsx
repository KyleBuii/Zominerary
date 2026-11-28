import { memo, useState } from 'react';
import { arrowOne, arrowThree, arrowTwo } from './Symbols';

const mapNote = {
    switch   : 3,
    replaced : 6,
    couldnt  : 7,
    pzgr     : 9,
};
const locationBoxNumber = ['War Factory'];

const Totenreich = ({ isKnower }) => {
    const [codeNote, setCodeNote] = useState('');
    const [boxNumber, setBoxNumber] = useState([]);
    const [blinks, setBlinks] = useState([[-1, -1], [-1, -1]]);

    const handleCodeNote = (note) => {
        setCodeNote(note);
    };

    const handleBoxNumber = (number) => {
        setBoxNumber((prev) => [...prev, number]);
    };

    const handleBlinks = (set, position, number) => {
        setBlinks((prev) => {
            const newBlinks = [...prev];
            newBlinks[set][position] = number;
            return newBlinks;
        });
    };

    return (
        <section className='page'>
            <span className='main-title title-totenreich'>Totenreich</span>
            {(isKnower)
                ? <>
                    <div className='title'>
                        <span></span>
                        <span>Box</span>
                        <span></span>
                    </div>
                    <div className='side-activity horizontal'>
                        {(codeNote === '')
                            ? <div className='codes wrap'>
                                <button className='symbol'
                                    onClick={() => handleCodeNote('switch')}>
                                    Switch
                                </button>
                                <button className='symbol'
                                    onClick={() => handleCodeNote('replaced')}>
                                    Replaced
                                </button>
                                <button className='symbol'
                                    onClick={() => handleCodeNote('couldnt')}>
                                    Couldn't
                                </button>
                                <button className='symbol'
                                    onClick={() => handleCodeNote('pzgr')}>
                                    PzGR
                                </button>
                            </div>
                            : <></>}
                        {(!boxNumber[0])
                            ? <div className='codes wrap'>
                                {Array.from({ length: 9 }, (_, i) => i + 1).map((number) => {
                                    return <button className='symbol'
                                        onClick={() => handleBoxNumber(number)}
                                        key={`war-factory-box-number-${number}`}>
                                        {number}
                                    </button>
                                })}
                            </div>
                            : <></>}
                    </div>
                    <div className='codes'>
                        <button className='symbol'>{locationBoxNumber[boxNumber.indexOf(mapNote[codeNote])]}</button>
                    </div>
                    <div className='title'>
                        <span></span>
                        <span>Blinks</span>
                        <span></span>
                    </div>
                    {((blinks[0][0] === -1 || blinks[0][1] === -1) || (blinks[1][0] === -1 || blinks[1][1] === -1))
                        ? <div className='codes wrap'>
                            {(blinks[0][0] === -1 || blinks[0][1] === -1)
                                ? <div className='codes'>
                                    <div className='codes wrap'
                                        style={{ visibility: (blinks[0][0] === -1) ? 'visible' : 'hidden' }}>
                                        {[...Array(7).keys()].map((number) => {
                                            return <button className='symbol'
                                                onClick={() => handleBlinks(0, 0, number)}
                                                key={`amplitude-set-1-${number}`}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                    <div className='codes wrap'
                                        style={{ visibility: (blinks[0][1] === -1) ? 'visible' : 'hidden' }}>
                                        {[...Array(8).keys()].map((number) => {
                                            return <button className='symbol'
                                                onClick={() => handleBlinks(0, 1, number)}
                                                key={`amplitude-set-1-${number}`}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                </div>
                                : <></>}
                            {(blinks[1][0] === -1 || blinks[1][1] === -1)
                                ? <div className='codes'>
                                    <div className='codes wrap'
                                        style={{ visibility: (blinks[1][0] === -1) ? 'visible' : 'hidden' }}>
                                        {[...Array(7).keys()].map((number) => {
                                            return <button className='symbol'
                                                onClick={() => handleBlinks(1, 0, number)}
                                                key={`amplitude-set-1-${number}`}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                    <div className='codes wrap'
                                        style={{ visibility: (blinks[1][1] === -1) ? 'visible' : 'hidden' }}>
                                        {[...Array(8).keys()].map((number) => {
                                            return <button className='symbol'
                                                onClick={() => handleBlinks(1, 1, number)}
                                                key={`amplitude-set-1-${number}`}>
                                                {number + 1}
                                            </button>
                                        })}
                                    </div>
                                </div>
                            : <></>}
                        </div>
                        : <></>}
                    <div className='codes'>
                        <button className='symbol fill'>{blinks[0][0]}</button>
                        <button className='symbol fill'>{blinks[0][1]}</button>
                        <button className='symbol fill'>{blinks[1][0]}</button>
                        <button className='symbol fill'>{blinks[1][1]}</button>
                    </div>
                </>
                : <>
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
                            src='/totenreich/starting-room/spawn.webp'
                            alt='Spawn'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Travel to Eidskallen Square</li>
                        </ol>
                    </div>
                    {/* Reclaim Power */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Reclaim Power</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/reclaim-power/rcxd.webp'
                            alt='RCXD'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Grab RCXD</li>
                            <li>Travel to Fishery Island</li>
                            <li>Travel to Skallen Market</li>
                            <img className='big-image'
                                src='/totenreich/reclaim-power/power-1.webp'
                                alt='Power 1'
                                decoding='async'
                                loading='lazy'/>
                            <li>Repair Power</li>
                            <li>Travel to Fishery Island</li>
                            <li>Travel to Core Foundry</li>
                            <img className='big-image'
                                src='/totenreich/reclaim-power/rcxd-spot.webp'
                                alt='RCXD spot'
                                decoding='async'
                                loading='lazy'/>
                            <li>Use RCXD Near Spot</li>
                            <li>Jump to Boat</li>
                            <img className='big-image'
                                src='/totenreich/reclaim-power/rcxd-jump.webp'
                                alt='RCXD jump'
                                decoding='async'
                                loading='lazy'/>
                            <li>Drive Under Shutter and Blow Up Door</li>
                            <li>Repair Power</li>
                            <img className='big-image'
                                src='/totenreich/reclaim-power/power-2.webp'
                                alt='Power 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Tyr's Foot</li>
                        </ol>
                    </div>
                    {/* GET OUT OF MY HEAD */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>GET OUT OF MY HEAD</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/get-out-of-my-head/foot.webp'
                            alt='Foot'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Read Note If Present</li>
                            {(codeNote === '')
                                ? <>
                                    <li><span className='optional'>[Optional]</span> What is Second Word on Note?</li>
                                    <div className='codes wrap'>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('switch')}>
                                            Switch
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('replaced')}>
                                            Replaced
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('couldnt')}>
                                            Couldn't
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('pzgr')}>
                                            PzGR
                                        </button>
                                    </div>
                                </>
                                : <></>}
                            <li>Enter Tyr's Head</li>
                            <img className='big-image'
                                src='/totenreich/get-out-of-my-head/ejection.webp'
                                alt='Ejection'
                                decoding='async'
                                loading='lazy'/>
                            <li>Initiate Ejection</li>
                            <li>Go in Pod with Zombie</li>
                            <li>Grab Admin Keycard</li>
                            <li>Travel to Dry Dock</li>
                            <li>Lower Wall</li>
                            <img className='big-image'
                                src='/totenreich/get-out-of-my-head/lower-wall.webp'
                                alt='Lower wall'
                                decoding='async'
                                loading='lazy'/>
                            {(codeNote === '')
                                ? <>
                                    <li>Read Note</li>
                                    <li>What is Second Word on Note?</li>
                                    <div className='codes wrap'>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('switch')}>
                                            Switch
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('replaced')}>
                                            Replaced
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('couldnt')}>
                                            Couldn't
                                        </button>
                                        <button className='symbol'
                                            onClick={() => handleCodeNote('pzgr')}>
                                            PzGR
                                        </button>
                                    </div>
                                </>
                                : <></>}
                            <li>Wall Jump Off Wall to Grab Chain</li>
                            <img className='big-image'
                                src='/totenreich/get-out-of-my-head/chain.webp'
                                alt='Chain'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to War Factory</li>
                            <img className='big-image'
                                src='/totenreich/get-out-of-my-head/admin-door.webp'
                                alt='Admin door'
                                decoding='async'
                                loading='lazy'/>
                            <li>Open Admin Door</li>
                            <li>Grab Glock Drop Controller</li>
                            <li>Read Box Number</li>
                            <img className='big-image'
                                src='/totenreich/get-out-of-my-head/box-war.webp'
                                alt='Ejection'
                                decoding='async'
                                loading='lazy'/>
                            <li>What Box Number?</li>
                            {(!boxNumber[0])
                                ? <div className='codes wrap'>
                                    {Array.from({ length: 9 }, (_, i) => i + 1).map((number) => {
                                        return <button className='symbol'
                                            onClick={() => handleBoxNumber(number)}
                                            key={`war-factory-box-number-${number}`}>
                                            {number}
                                        </button>
                                    })}
                                </div>
                                : <></>}
                            <li>Travel to Storm Bridge</li>
                        </ol>
                    </div>
                    {/* Bear Hunt */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Bear Hunt</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/bear-hunt/chunks.webp'
                            alt='Chunks'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                                <div className='note'>
                                    <span>[</span>
                                    <div className='subnote'>
                                        <span>PAP</span>
                                        <span className='normal'>=</span>
                                        <span className='normal'>Pack-a-Punch</span>
                                    </div>
                                    <span>]</span>
                                </div>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Grab Chunks</li>
                            <li>Grab Fishing Rod</li>
                            <li>Travel to Skallen Market</li>
                            <img className='big-image'
                                src='/totenreich/bear-hunt/chunks-spot.webp'
                                alt='Chunks spot'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Chunks</li>
                            <li>Travel to Fishery Island</li>
                            <li>Initiate Sync</li>
                            <li>Travel to Room Left of PAP</li>
                            <img className='big-image'
                                src='/totenreich/bear-hunt/window.webp'
                                alt='Window'
                                decoding='async'
                                loading='lazy'/>
                            <li>Look Inside Window</li>
                            <img className='big-image'
                                src='/totenreich/bear-hunt/hallway.webp'
                                alt='Hallway'
                                decoding='async'
                                loading='lazy'/>
                            <li>Take Note of Number Above Green Triangles</li>
                            <li>Look Around Room for Jars with Corrsponding Number to Letter</li>
                            <div className='codes'>
                                {[...Array(5).keys()].map((number) => {
                                    return <button className='symbol'
                                        key={`hallway-sign-${number}`}>
                                        {number + 1}
                                    </button>
                                })}
                            </div>
                            <div className='codes'>
                                {['A', 'B', 'C', 'D', 'E'].map((letter) => {
                                    return <button className='symbol'
                                        key={`hallway-sign-${letter}`}>
                                        {letter}
                                    </button>
                                })}
                            </div>
                            <li>Grab Jar and Put On Machine [2]</li>
                            <img className='big-image'
                                src='/totenreich/bear-hunt/rcxd-room.webp'
                                alt='RCXD room'
                                decoding='async'
                                loading='lazy'/>
                            <li>Once Jar on Left Is Filled, Grab and Put on Claw</li>
                            <li>Grab Necrospike</li>
                            <li>Pick Lock</li>
                            <li>Grab Uranium</li>
                            <li>Travel to Burial Grounds</li>
                            <img className='big-image'
                                src='/totenreich/bear-hunt/chain-door.webp'
                                alt='Chain door'
                                decoding='async'
                                loading='lazy'/>
                            <li>Insert Chain and Open Door</li>
                            <li>Push to Special Round</li>
                            <li>Kill <span className='high-value-target'>Ozkarron</span></li>
                            <li>Grab Lantern</li>
                            <li>Go Down Stairs</li>
                        </ol>
                    </div>
                    {/* Infiltrate the Lighthouse */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Infiltrate the Lighthouse</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/infiltrate-the-lighthouse/lantern-spot.webp'
                            alt='Lantern spot'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Place Lantern</li>
                            <li>Solve by Interacting with Matching Symbol on Each Side in Order</li>
                            <div className='codes wrap'>
                                {['Left', 'Right', 'Back', 'Front'].map((direction) => {
                                    return <button className='symbol short'
                                        key={`lantern-solve-direction-${direction}`}>
                                        {direction}
                                    </button>
                                })}
                            </div>
                            <div className='codes wrap'>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/alien.webp'
                                        alt='Alien'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Alien</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/fish.webp'
                                        alt='Fish'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Fish</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/horse.webp'
                                        alt='Horse'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Horse</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/human.webp'
                                        alt='Human'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Human</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/swan.webp'
                                        alt='Swan'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Swan</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/triangle.webp'
                                        alt='Triangle'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Triangle</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/ufo.webp'
                                        alt='UFO'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>UFO</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/infiltrate-the-lighthouse/umbrella.webp'
                                        alt='Umbrella'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Umbrella</button>
                                </div>
                            </div>
                            <li>Follow and Aid Ghost</li>
                            <li>On Second Aid Ghost Task, Use Glock Drop</li>
                            <li>Train Around Glock Drop and Kill Floating Zombies</li>
                            <li>If Successful, Grab Uranium, Otherwise Try Again When Free</li>
                            <li>Parkour to Lighthouse</li>
                            <li>Grab Crowbar</li>
                            <img className='big-image'
                                src='/totenreich/infiltrate-the-lighthouse/crowbar.webp'
                                alt='Crowbar'
                                decoding='async'
                                loading='lazy'/>
                            <li>Continue Upward</li>
                            <li>At Top, Interact with Ladder</li>
                            <li>Grab <span className={'high-value-weapon'}>Wonder Weapon</span></li>
                            <li>Push a Round</li>
                        </ol>
                    </div>
                    {/* Uranium Collection */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Uranium Collection</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/uranium-collection/lighthouse.webp'
                            alt='Lighthouse'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Find Green Fish at Fishing Spots by Looking in Water When Fish Jumps</li>
                            <div className='codes wrap'>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-lighthouse-1.webp'
                                        alt='Lighthouse 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Lighthouse</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-lighthouse-2.webp'
                                        alt='Lighthouse 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Lighthouse</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-spawn-1.webp'
                                        alt='Spawn 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Spawn</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-spawn-2.webp'
                                        alt='Spawn 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Spawn</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-square-1.webp'
                                        alt='Square 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Eidskallen Square</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-square-2.webp'
                                        alt='Square 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Eidskallen Square</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-island-1.webp'
                                        alt='Island 1'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Fishery Island</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-island-2.webp'
                                        alt='Island 2'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Fishery Island</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-foot.webp'
                                        alt='Foot'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Tyr's Foot</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-shoulder.webp'
                                        alt='Shoulder'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Tyr's Shoulder</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <img className='smaller-image'
                                        src='/totenreich/uranium-collection/fish-dock.webp'
                                        alt='Dock'
                                        decoding='async'
                                        loading='lazy'/>
                                    <button className='symbol fill'>Dry Dock</button>
                                </div>
                            </div>
                            <li>After Finding Green Fish, Find and Kill Irradiated Ravager Around Map [3]</li>
                            <li>Grab Uranium</li>
                            <li>Interact with Box and Grab Flak Gun Round</li>
                            <div className='codes'>
                                <button className='symbol'>{locationBoxNumber[boxNumber.indexOf(mapNote[codeNote])]}</button>
                            </div>
                            <li>Travel to Lighthouse</li>
                            <img className='big-image'
                                src='/totenreich/uranium-collection/cannon.webp'
                                alt='Cannon'
                                decoding='async'
                                loading='lazy'/>
                            <li>Insert Flak Gun Round</li>
                            <li>Melee with <span className={'high-value-weapon'}>Wonder Weapon</span></li>
                            <li>Travel to Spawn</li>
                            <img className='big-image'
                                src='/totenreich/uranium-collection/search.webp'
                                alt='Search'
                                decoding='async'
                                loading='lazy'/>
                            <li>Search Head</li>
                            <li>Grab Transmitter</li>
                            <li>Travel to Tyr's Shoulder or Foot</li>
                            <li>Enter Tyr's Head</li>
                        </ol>
                    </div>
                    {/* Boom Boom Boom Boom Boom */}
                    <div>
                        <div className='title'>
                            <span></span>
                            <span>Boom Boom Boom Boom Boom</span>
                            <span></span>
                        </div>
                        <img className='big-image'
                            src='/totenreich/boom-boom-boom-boom-boom/transmitter.webp'
                            alt='Transmitter'
                            decoding='async'
                            loading='lazy'/>
                        <div className='sub-title'>
                            <div>
                                <span>Steps</span>
                            </div>
                            <div></div>
                        </div>
                        <ol>
                            <li>Insert Transmitter</li>
                            <li>Count Blinks on Both Sides [2 Sets]</li>
                            {((blinks[0][0] === -1 || blinks[0][1] === -1) || (blinks[1][0] === -1 || blinks[1][1] === -1))
                                ? <div className='codes wrap'>
                                    {(blinks[0][0] === -1 || blinks[0][1] === -1)
                                        ? <div className='codes'>
                                            <div className='codes wrap'
                                                style={{ visibility: (blinks[0][0] === -1) ? 'visible' : 'hidden' }}>
                                                {[...Array(7).keys()].map((number) => {
                                                    return <button className='symbol'
                                                        onClick={() => handleBlinks(0, 0, number)}
                                                        key={`amplitude-set-1-${number}`}>
                                                        {number + 1}
                                                    </button>
                                                })}
                                            </div>
                                            <div className='codes wrap'
                                                style={{ visibility: (blinks[0][1] === -1) ? 'visible' : 'hidden' }}>
                                                {[...Array(8).keys()].map((number) => {
                                                    return <button className='symbol'
                                                        onClick={() => handleBlinks(0, 1, number)}
                                                        key={`amplitude-set-1-${number}`}>
                                                        {number + 1}
                                                    </button>
                                                })}
                                            </div>
                                        </div>
                                        : <></>}
                                    {(blinks[1][0] === -1 || blinks[1][1] === -1)
                                        ? <div className='codes'>
                                            <div className='codes wrap'
                                                style={{ visibility: (blinks[1][0] === -1) ? 'visible' : 'hidden' }}>
                                                {[...Array(7).keys()].map((number) => {
                                                    return <button className='symbol'
                                                        onClick={() => handleBlinks(1, 0, number)}
                                                        key={`amplitude-set-1-${number}`}>
                                                        {number + 1}
                                                    </button>
                                                })}
                                            </div>
                                            <div className='codes wrap'
                                                style={{ visibility: (blinks[1][1] === -1) ? 'visible' : 'hidden' }}>
                                                {[...Array(8).keys()].map((number) => {
                                                    return <button className='symbol'
                                                        onClick={() => handleBlinks(1, 1, number)}
                                                        key={`amplitude-set-1-${number}`}>
                                                        {number + 1}
                                                    </button>
                                                })}
                                            </div>
                                        </div>
                                    : <></>}
                                </div>
                                : <></>}
                            <li>Travel to Core Foundry</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/rope.webp'
                                alt='Rope'
                                decoding='async'
                                loading='lazy'/>
                            <li>Defrost Rope with <span className={'high-value-weapon'}>Wonder Weapon</span> Melee or Molotov</li>
                            <li>Go Up Rope</li>
                            <li>Interact with Machine</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/coordinates.webp'
                                alt='Coordinates'
                                decoding='async'
                                loading='lazy'/>
                            <li>Enter Amplitude and Frequency</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/frequency.webp'
                                alt='Frequency'
                                decoding='async'
                                loading='lazy'/>
                            <div className='codes'
                                style={{ margin: '0 1rem 1rem' }}>
                                <button className='symbol fill'>{blinks[0][0]}</button>
                                <button className='symbol fill'>{blinks[0][1]}</button>
                            </div>
                            <li>If War Factory Didn't Blow Up, Enter Second Set</li>
                            <div className='codes'>
                                <button className='symbol long'>{blinks[1][0]}</button>
                                <button className='symbol long'>{blinks[1][1]}</button>
                            </div>
                            <li>Once Blown, Grab Wunderbarrage Controller</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/controller.webp'
                                alt='Controller'
                                decoding='async'
                                loading='lazy'/>
                            <li>Travel to Location Between Dry Dock and Fjord Road</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/door.webp'
                                alt='Door'
                                decoding='async'
                                loading='lazy'/>
                            <li>Use Wunderbarrage Controller on Door</li>
                            <li>When Door Opens, Complete Claw Machine by Connecting Uranium Until Green</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/claw-machine.webp'
                                alt='Claw machine'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Core</li>
                            <li>Travel to Spawn</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/barrel-spot.webp'
                                alt='Barrel spot'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Core</li>
                            <li>Start Charging</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/generator.webp'
                                alt='Generator'
                                decoding='async'
                                loading='lazy'/>
                            <li>When Interrupted, Start Charging Again</li>
                            <li>Grab Charged Core</li>
                            <li>Travel to Storm Bridge</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/barrel-spot-2.webp'
                                alt='Barrel spot 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Charged Core</li>
                            <li>After Animation Finishes, Travel to Tyr's Foot</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/shard.webp'
                                alt='Shard'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Shard</li>
                            <li>Travel to Church</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/injection.webp'
                                alt='Injection'
                                decoding='async'
                                loading='lazy'/>
                            <li>Grab Disciple Injection</li>
                            <li>Travel to Hall</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/shard-spot.webp'
                                alt='Shard spot'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Shard</li>
                            <li>Melee with <span className={'high-value-weapon'}>Wonder Weapon</span></li>
                            <li>Use Disciple Injection and Toss Zombies at Shard Spot</li>
                            <li>Kill Vornaketh</li>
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
                            <li>Grab Sunstone</li>
                            <li>Travel to Church</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/sunstone.webp'
                                alt='Sunstone'
                                decoding='async'
                                loading='lazy'/>
                            <li>Place Sunstone</li>
                            <li>Melee with <span className={'high-value-weapon'}>Wonder Weapon</span></li>
                            <li>Look at Runes in Sky</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/runes.webp'
                                alt='Runes'
                                decoding='async'
                                loading='lazy'/>
                            <li>Take Note of Symbol with Arrow Pointing to it [3]</li>
                            <div className='codes'>
                                <div className='side-activity horizontal'>
                                    <button className='symbol'>{arrowOne}</button>
                                    <button className='symbol'>1</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <button className='symbol'>{arrowTwo}</button>
                                    <button className='symbol'>2</button>
                                </div>
                                <div className='side-activity horizontal'>
                                    <button className='symbol'>{arrowThree}</button>
                                    <button className='symbol'>3</button>
                                </div>
                            </div>
                            <li>Find Bonfire with Matching Symbol in Order and Use <span className={'high-value-weapon'}>Wonder Weapon</span> Charged Attack [3]</li>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/bonfire.webp'
                                alt='Bonfire'
                                decoding='async'
                                loading='lazy'/>
                            <img className='big-image'
                                src='/totenreich/boom-boom-boom-boom-boom/bonfire-2.webp'
                                alt='Bonfire 2'
                                decoding='async'
                                loading='lazy'/>
                            <li>Enter Tyr's Head and Press Button to Start Boss Fight</li>
                        </ol>
                    </div>
                </>}
        </section>
    );
};

export default memo(Totenreich);