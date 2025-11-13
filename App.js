import React from 'react';
import {ScrollView, Text} from 'react-native';
import Glitch from './Glitch';

const GP = () => {
    return (
        <ScrollView>
            <Text></Text>
            <Text></Text>
            <Text></Text>
            <Text style={{fontSize:39,fontWeight:'bold',textTransform:'uppercase', textAlign:'center', fontFamily:'Century Gothic'}}>
                Glitch Productions
            </Text>
            <Glitch title=' Meta Runner'
                    info='Set in a cyberpunk future where competitive gaming and e-sports are the center of culture,
                   business, and technology, cybernetically enhanced gamers called "Meta Runners" go head to head in
                   high stakes gaming competitions. But beneath the neon lights and cheering crowds, shadowy
                   megacorporations and criminal gangs vie with each for control of everything.'
                    icon_name='gamepad'
                    icon_color='#87ceff'
                    poster={require('./img/meta-runner.jpg')}
            />
            <Glitch title=' Sunset Paradise'
                    info='All Meggy Spletzer wanted was a relaxing break. Instead she found an island filled with potato
                    bandits, cat burglars, dancing supervillains, and one very angry ice cream man, who all want to turn
                    her peaceful vacation into a crime-fighting adventure.'
                    icon_name='sun'
                    icon_color='#ff8b54'
                    poster={require('./img/sunset-paradise.jpg')}
            />
            <Glitch title=' Murder Drones'
                    info='From the twisted mind of Liam Vickers, comes a heart warming story of "destroy all humans."
                   Uzi, a sardonic teen worker robot gone rogue befriends N, an excitable optimistic disassembly drone
                   sent to destroy her, creating what we can assume is a very bad relationship for mankind.'
                    icon_name='skull'
                    icon_color='#7851ff'
                    poster={require('./img/murder-drones.jpg')}
            />
            <Glitch title=' The Amazing Digital Circus'
                    info='The Amazing Digital Circus is a surreal, psychological comedy about a bunch of cute cartoon
                   characters that hate their lives and want to leave. The series follows the adventures of Pomni, a
                   normal woman who unexplainably becomes trapped in a virtual reality with five other humans and are
                   subject to the whims of a wacky AI and their own personal traumas.'
                    icon_name='tent'
                    icon_color='#ff143c'
                    poster={require('./img/tadc.jpg')}
            />
            <Glitch title=' The Gaslight District'
                    info="From the twisted mind of Nick Szopko comes 'The Gaslight District,' a supernatural crime
                    series about a family of undead gangsters in a town where death means nothing and consequences only
                    matter if you can't slime your way out of them."
                    icon_name='traffic-light'
                    icon_color='#50ff78'
                    poster={require('./img/gaslight-district.jpg')}
            />
            <Glitch title=' Knights of Guinevere'
                    info='Knights of Guinevere is a psychological thriller set in the far future that welcomes you to a
                    planet-wide amusement park in the clouds!... And the shadows beneath it, where a broken Princess
                    Android might be two dreamers’ tickets to better lives, or the end of them.'
                    icon_name='gear'
                    icon_color='#0047ff'
                    poster={require('./img/kog.jpg')}
            />
            <Glitch title=' Lackadaisy'
                    info="Hidden under the unassuming Little Daisy Cafe and run by the widowed and strong-willed Mitzi
                    May, Lackadaisy still holds its own in the rough-and-ready world of bootleggin' bandits... but for
                    how much longer? Will tenacity, class, and a little bit of crazy be enough to ensure the survival of
                    Mitzi and her gang?"
                    icon_name='cat'
                    icon_color='#ffd700'
                    poster={require('./img/lackadaisy.jpg')}
            />
        </ScrollView>
    );
};

export default GP;
