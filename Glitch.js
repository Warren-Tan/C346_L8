import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const styles = StyleSheet.create({
    parent: {
        flex:1,
        flexDirection: 'row',
        height: 819,
        backgroundColor: '#333333',
        borderColor: 'black',
        alignItems: 'center',
        borderWidth: 3,
    },
    child: {
        textAlign: 'center',
    },
    texts: {
        color: 'white',
        textAlign: 'center'
    }
})

const Glitch = ({title, info, icon_name, icon_color, poster}) => {
    return (
        <View style={[styles.parent]}>
            <View>
                <FontAwesome6 name={icon_name} size={39}
                              color={icon_color} style={[styles.child]}/>
                <Text style={[styles.texts, {fontSize:39,textAlign:'center'}]}>
                    {title}
                </Text>
                <Text style={[styles.texts, {fontSize:18}]}>
                    {info}
                </Text>
                <Text></Text>
                <Image source={poster}
                       style={{width:234,height:351,alignSelf:'center'}}
                />
            </View>
        </View>
    );
};

export default Glitch;