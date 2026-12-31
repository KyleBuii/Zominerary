import { memo } from 'react';

const Rex = () => {
    return (
        <section className='page'>
            <span className='main-title title-rex'>Rex Infernus</span>
            {/* Starting Room */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Starting Room</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/starting-room/starting-room.webp'
                    alt='Starting room'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Push Rounds [3]</li>
                    <li>Pickup Phone</li>
                    <img className='big-image'
                        src='/rex-infernus/starting-room/phone.webp'
                        alt='Phone'
                        decoding='async'
                        loading='lazy'/>
                    <li>Enter Portal</li>
                </ol>
            </div>
            {/* Skull Chasing */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Skull Chasing</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/skull-chasing/seed.webp'
                    alt='Seed'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Place World Seed</li>
                    <li>Follow and Kill Skull [2]</li>
                    <li className='connect-list-item first-connect'>Shoot Skull Until It Blows Up</li>
                    <li className='connect-list-item'>Grab Flame from Cauldron</li>
                    <div className='connect-list-item'>
                        <div className='codes wrap'
                            style={{ margin: '0 1rem', padding: '1rem 0' }}>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/caltheris-cauldron.webp'
                                    alt='Caltheris cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Caltheris</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/dravakar-cauldron.webp'
                                    alt='Dravakar cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Dravakar</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/nyxara-cauldron.webp'
                                    alt='Nyxara cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Nyxara</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/veytharion-cauldron.webp'
                                    alt='Veytharion cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Veytharion</button>
                            </div>
                        </div>
                    </div>
                    <li className='connect-list-item'>Travel to Nexus Forge</li>
                    <li className='connect-list-item'>Shoot Flame in Cauldron</li>
                    <div className='connect-list-item'>
                        <img className='big-image'
                            src='/rex-infernus/skull-chasing/cauldron.webp'
                            alt='Cauldron'
                            decoding='async'
                            loading='lazy'/>
                    </div>
                    <li className='connect-list-item'>Turn Wheel</li>
                    <div className='connect-list-item last-connect-image'>
                        <img className='big-image'
                            src='/rex-infernus/skull-chasing/wheel.webp'
                            alt='Wheel'
                            decoding='async'
                            loading='lazy'/>
                    </div>
                    <li>Shoot Ball Until It Falls</li>
                    <img className='big-image'
                        src='/rex-infernus/skull-chasing/ball.webp'
                        alt='Ball'
                        decoding='async'
                        loading='lazy'/>
                    <li>Push a Round</li>
                    <li>Look at Yellow House and Take Note of Symbol Position</li>
                    <li>Push a Round for New Symbol</li>
                    <li>Click Symbols In Order [4]</li>
                    <img className='big-image'
                        src='/rex-infernus/skull-chasing/yellow-house.webp'
                        alt='Yellow house'
                        decoding='async'
                        loading='lazy'/>
                    {(mannequin === -1)
                        ? <div className='map-container'>
                            <img className='map'
                                src='/paradox/map-mannequin.webp'
                                alt='Map mannequin'
                                decoding='async'
                                loading='lazy'/>
                            <div className='map-buttons'>
                                {[...Array(12).keys()].map((number) => {
                                    return <button className={`map-button-${number}`}
                                        onClick={() => setMannequin(number)}
                                        key={`map-button-${number}`}></button>
                                })}
                            </div>
                        </div>
                        : <></>}
                    <li>Travel to Caltheris Main Chamber</li>
                </ol>
            </div>
            {/* Grab the Orb */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Grab the Orb</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/grab-the-orb/plates.webp'
                    alt='Plates'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Stand on Plate and Shoot Red Targets [4]</li>
                    <li>Plate 1 → Front</li>
                    <li>Plate 2 → Front and Both Sides</li>
                    <li>Plate 3 → Behind</li>
                    <li>Plate 4 → Right</li>
                    <li>Interact with Orbs and Lantern</li>
                    <li>Interacting with Lantern Every Round Spawns Orbs</li>
                    <li>Keep Interacting with Orbs Until Thread Drops</li>
                    <li>Use Grapple to Pull In Orbs</li>
                    <li>Once Thread Drops, Travel to Caltheris Main Chamber</li>
                    <img className='big-image'
                        src='/rex-infernus/grab-the-orb/caltheris-cauldron.webp'
                        alt='Caltheris cauldron'
                        decoding='async'
                        loading='lazy'/>
                    <li>Place Thread In Cauldron</li>
                    <li>Travel to Dravakar Main Chamber</li>
                </ol>
            </div>
            {/* Hammer Time */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Hammer Time</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/hammer-time/explosive-wall.webp'
                    alt='Explosive wall'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Explode Wall and Grab Fracture</li>
                    <li>Travel to Dravakar Sanctuary</li>
                    <img className='big-image'
                        src='/rex-infernus/hammer-time/blue-wall.webp'
                        alt='Blue wall'
                        decoding='async'
                        loading='lazy'/>
                    <li>Interact with Wall</li>
                    <li>What are Last Words?</li>
                    <li>Hit Switches that Amount of Times</li>
                    <li>Interact with Middle Switch</li>
                    <img className='big-image'
                        src='/rex-infernus/hammer-time/switch-middle.webp'
                        alt='Switch middle'
                        decoding='async'
                        loading='lazy'/>
                    <li>
                        <div className='image-list'>
                            <span>Buy Shatter Blast</span>
                            <img className='ammo-mod'
                                src='/ammo-mods/shatter-blast.webp'
                                alt='Ammo mod shatter blast'
                                decoding='async'
                                loading='lazy'/>
                        </div>
                    </li>
                    <li>Grapple Upward</li>
                    <li>Use Shatter Blast Near Shields</li>
                    <li>Do for Each Shield Until Hammer and Shadow Rift Ammo Mod</li>
                    <li>Travel to Dravakar Main Chamber</li>
                    <img className='big-image'
                        src='/rex-infernus/hammer-time/dravakar-cauldron.webp'
                        alt='Dravakar cauldron'
                        decoding='async'
                        loading='lazy'/>
                    <li>Place Hammer In Cauldron</li>
                    <li>Travel to Nexus Forge</li>
                </ol>
            </div>
            {/* Giving Life to a Vine */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Giving Life to a Vine</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/giving-life-to-a-vine/middle.webp'
                    alt='Middle'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Grapple Orb In Middle Pit</li>
                    <li>Crank Wheel</li>
                    <li>Grab Purple Fire</li>
                    <li>Travel to Nyxara Main Chamber</li>
                    <img className='big-image'
                        src='/rex-infernus/giving-life-to-a-vine/nyxara-fracture.webp'
                        alt='Nyxara fracture'
                        decoding='async'
                        loading='lazy'/>
                    <li>Place Fracture</li>
                    <li>Travel to Nyxara Sanctuary</li>
                    <img className='big-image'
                        src='/rex-infernus/giving-life-to-a-vine/nyxara-eye.webp'
                        alt='Nyxara eye'
                        decoding='async'
                        loading='lazy'/>
                    <li>Shoot Purple Fire at Eye</li>
                    <li>Use Grapple on Spots to Bounce Shot at Door</li>
                    <div className='codes wrap'>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/giving-life-to-a-vine/nyxara-spots-1.webp'
                                alt='Nyxara spots 1'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Nyxara Sanctuary</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/giving-life-to-a-vine/nyxara-spots-2.webp'
                                alt='Nyxara spots 2'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Nyxara Sanctuary</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/giving-life-to-a-vine/nyxara-spots-3.webp'
                                alt='Nyxara spots 3'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Nyxara Main Chamber</button>
                        </div>
                    </div>
                    <li>Enter Door</li>
                    <img className='big-image'
                        src='/rex-infernus/giving-life-to-a-vine/nyxara-door.webp'
                        alt='Nyxara door'
                        decoding='async'
                        loading='lazy'/>
                    <li>Stand Near Vine</li>
                    <li>When Vine Has Life, Interact with Vine</li>
                    <li>Collect Parts</li>
                    <div className='codes wrap'>
                        <img className='smaller-image'
                            src='/rex-infernus/giving-life-to-a-vine/part-1.webp'
                            alt='Part 1'
                            decoding='async'
                            loading='lazy'/>
                        <img className='smaller-image'
                            src='/rex-infernus/giving-life-to-a-vine/part-2.webp'
                            alt='Part 2'
                            decoding='async'
                            loading='lazy'/>
                        <img className='smaller-image'
                            src='/rex-infernus/giving-life-to-a-vine/part-3.webp'
                            alt='Part 3'
                            decoding='async'
                            loading='lazy'/>
                    </div>
                    <li>Group and Kill Zombies with Shadow Rift to Get Scroll</li>
                    <li>If No Scroll, Push a Round and Interact with Vine</li>
                    <li>Travel to Nyxara Main Chamber</li>
                    <img className='big-image'
                        src='/rex-infernus/giving-life-to-a-vine/nyxara-cauldron.webp'
                        alt='Nyxara cauldron'
                        decoding='async'
                        loading='lazy'/>
                    <li>Place Scroll In Cauldron</li>
                    <li>Travel to Dravakar Sanctuary</li>
                    <li>Forge and Grab Wonder Weapon</li>
                    <li>Travel to Veytharion Main Chamber</li>
                </ol>
            </div>
            {/* Jelly Blox */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>Jelly Blox</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/jelly-blox/veytharion-main.webp'
                    alt='Veytharion main'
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
                                <span>Pack-a-Punch</span>
                            </div>
                            <span>]</span>
                        </div>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Grab Blocks and Bring to Wall [4]</li>
                    <div className='codes wrap'>
                        <img className='big-image'
                            style={{ margin: 0, width: '100%' }}
                            src='/rex-infernus/jelly-blox/blocks-1.webp'
                            alt='Blocks 1'
                            decoding='async'
                            loading='lazy'/>
                        <img className='medium-image'
                            src='/rex-infernus/jelly-blox/blocks-2.webp'
                            alt='Blocks 2'
                            decoding='async'
                            loading='lazy'/>
                        <img className='medium-image'
                            src='/rex-infernus/jelly-blox/blocks-3.webp'
                            alt='Blocks 3'
                            decoding='async'
                            loading='lazy'/>
                    </div>
                    <li>Insert Starting Blocks</li>
                    <li>Move Each Block</li>
                    <li>Interact with Portal to Force Rain</li>
                    <li>Push a Round</li>
                    <li>Find Woven with Grapple</li>
                    <div className='codes wrap'>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/jelly-blox/woven-1.webp'
                                alt='Woven 1'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Spira Insula</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/jelly-blox/woven-3.webp'
                                alt='Woven 3'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Aranea Insula</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/jelly-blox/woven-2.webp'
                                alt='Woven 2'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Ruinas Insula</button>
                        </div>
                    </div>
                    <li>Travel to Veytharion Main Chamber</li>
                    <li>Push Rounds Until Exfil</li>
                    <li>Shoot Yellow House Symbols and Exfil</li>
                    <img className='big-image'
                        src='/rex-infernus/skull-chasing/yellow-house.webp'
                        alt='Yellow house'
                        decoding='async'
                        loading='lazy'/>
                    <li>Kill Oryndel</li>
                    <li>Enter Exfil</li>
                    <li>PAP Wonder Weapon with Free PAP Crystal</li>
                    <li>Charge Attack Cabinet and Grab Eye</li>
                    <img className='big-image'
                        src='/rex-infernus/jelly-blox/eye.webp'
                        alt='Eye'
                        decoding='async'
                        loading='lazy'/>
                    <li>Kill Until Max Ammo Drops</li>
                    <li>Pick Up Phone</li>
                    <li>Enter Portal</li>
                    <li>Empower and Grab Grapple</li>
                    <li>Grapple Panels [15]</li>
                    <img className='big-image'
                        src='/rex-infernus/jelly-blox/panel-top.webp'
                        alt='Panel top'
                        decoding='async'
                        loading='lazy'/>
                    <img className='big-image'
                        src='/rex-infernus/jelly-blox/panel-bottom.webp'
                        alt='Panel bottom'
                        decoding='async'
                        loading='lazy'/>
                    <li>Use Explosive - Molotov - Charge Attack on Webs [6]</li>
                    <li>Grapple Orb In Middle Pit</li>
                    <li>Do These Steps Quick</li>
                    <li className='connect-list-item double-number first-connect'>Crank Wheel</li>
                    <li className='connect-list-item double-number'>Turn Lever</li>
                    <div className='connect-list-item last-connect-image'>
                        <img className='big-image'
                            src='/rex-infernus/jelly-blox/lever.webp'
                            alt='Lever'
                            decoding='async'
                            loading='lazy'/>
                    </div>
                    <li>If Done Correctly, Monolith Will Turn</li>
                </ol>
            </div>
            {/* The Cleanse */}
            <div>
                <div className='title'>
                    <span></span>
                    <span>The Cleanse</span>
                    <span></span>
                </div>
                <img className='big-image'
                    src='/rex-infernus/giving-life-to-a-vine/middle.webp'
                    alt='Middle'
                    decoding='async'
                    loading='lazy'/>
                <div className='sub-title'>
                    <div>
                        <span>Steps</span>
                    </div>
                    <div></div>
                </div>
                <ol>
                    <li>Turn Monolith to Lineup with a Boss [4]</li>
                    <li className='connect-list-item double-number first-connect'>Grab Purple Fire</li>
                    <li className='connect-list-item double-number'>Bring Orb to Middle If Purple Fire Isn't Available</li>
                    <li className='connect-list-item double-number'>Travel to Corresponding Main Chamber</li>
                    <div className='connect-list-item'>
                        <div className='codes wrap'
                            style={{ margin: '0 1rem', padding: '1rem 0' }}>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/caltheris.webp'
                                    alt='Caltheris'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Caltheris</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/dravakar.webp'
                                    alt='Dravakar'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Dravakar</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/nyxara.webp'
                                    alt='Nyxara'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Nyxara</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/veytharion.webp'
                                    alt='Veytharion'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Veytharion</button>
                            </div>
                        </div>
                    </div>
                    <li className='connect-list-item double-number'>Shoot Purple Fire at Cauldron with Item Inside</li>
                    <div className='connect-list-item'>
                        <div className='codes wrap'
                            style={{ margin: '0 1rem', padding: '1rem 0' }}>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/caltheris-cauldron.webp'
                                    alt='Caltheris cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Caltheris</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/dravakar-cauldron.webp'
                                    alt='Dravakar cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Dravakar</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/nyxara-cauldron.webp'
                                    alt='Nyxara cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Nyxara</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/veytharion-cauldron.webp'
                                    alt='Veytharion cauldron'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Veytharion</button>
                            </div>
                        </div>
                    </div>
                    <li className='connect-list-item double-number'>Mark Zombie by Luring Near Cauldron</li>
                    <li className='connect-list-item double-number'>Bring Marked Zombie to Corresponding Trap</li>
                    <li className='connect-list-item double-number'>Interact with Plate</li>
                    <div className='connect-list-item'>
                        <div className='codes wrap'
                            style={{ margin: '0 1rem', padding: '1rem 0' }}>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/caltheris-plate.webp'
                                    alt='Caltheris plate'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Caltheris</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/dravakar-plate.webp'
                                    alt='Dravakar plate'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Dravakar</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/nyxara-plate.webp'
                                    alt='Nyxara plate'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Nyxara</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/veytharion-plate.webp'
                                    alt='Veytharion plate'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Veytharion</button>
                            </div>
                        </div>
                    </div>
                    <li className='connect-list-item double-number'>Stand on Plate and Do Action Based on Boss</li>
                    <li className='connect-list-item double-number'>Dravakar: Repair Armor</li>
                    <li className='connect-list-item double-number'>Caltheris: ADS</li>
                    <li className='connect-list-item double-number'>Nyxara: Prone</li>
                    <li className='connect-list-item double-number'>Veytharion: Jump</li>
                    <li className='connect-list-item double-number'>When Plate Opens, Charge Attack with Wonder Weapon</li>
                    <li className='connect-list-item double-number'>Position Disc</li>
                    <div className='connect-list-item'>
                        <div className='codes wrap'
                            style={{ margin: '0 1rem', padding: '1rem 0' }}>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/caltheris-lazer.webp'
                                    alt='Caltheris lazer'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Caltheris</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/dravakar-lazer.webp'
                                    alt='Dravakar lazer'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Dravakar</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/nyxara-lazer.webp'
                                    alt='Nyxara lazer'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Nyxara</button>
                            </div>
                            <div className='side-activity horizontal'>
                                <img className='smaller-image'
                                    src='/rex-infernus/the-cleanse/veytharion-lazer.webp'
                                    alt='Veytharion lazer'
                                    decoding='async'
                                    loading='lazy'/>
                                <button className='symbol fill'>Veytharion</button>
                            </div>
                        </div>
                    </div>
                    <li className='connect-list-item double-number'>Get Kills Near Disc</li>
                    <li className='connect-list-item double-number'>When Wall Breaks at Laser, Shoot Statue</li>
                    <li className='connect-list-item double-number'>Kill Shadow Soul [4]</li>
                    <li className='connect-list-item double-number'>Shoot Statue Until White</li>
                    <li className='connect-list-item double-number last-connect'>Grapple and Charge Attack with Wonder Weapon Orb Under Head</li>
                    <li>DO ALL BOSSES BEFORE CONTINUING</li>
                    <li>Travel to Nexus Forge</li>
                    <li>While Raining, Grab and Shoot Purple Fire at Boss Head [4]</li>
                    <div className='codes wrap'
                        style={{ margin: '0 1rem', padding: '1rem 0' }}>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/the-cleanse/caltheris-spot.webp'
                                alt='Caltheris spot'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Caltheris</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/the-cleanse/dravakar-spot.webp'
                                alt='Dravakar spot'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Dravakar</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/the-cleanse/nyxara-spot.webp'
                                alt='Nyxara spot'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Nyxara</button>
                        </div>
                        <div className='side-activity horizontal'>
                            <img className='smaller-image'
                                src='/rex-infernus/the-cleanse/veytharion-spot.webp'
                                alt='Veytharion spot'
                                decoding='async'
                                loading='lazy'/>
                            <button className='symbol fill'>Veytharion</button>
                        </div>
                    </div>
                    <li>Travel to Nexus Core</li>
                    <li>Stand on Plate to Start Boss Fight</li>
                </ol>
            </div>
        </section>
    );
};

export default memo(Rex);