import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

function MyApp() {
    return (
        <View style={styles.container}>
            <Text style={{fontSize: 20, fontWeight: "bold"}}>Lesson 07 - StyleSheets and Flexboxes</Text>

            <View style={{paddingTop: 5}}>
                <Text style={{fontSize: 24}}>Value</Text>
                <Text style={{color: 'green'}}>Excellence</Text>
                <Text style={{backgroundColor: 'yellow'}}>Customer-Centric</Text>
                <Text style={{fontStyle: 'italic'}}>Integrity</Text>
                <Text style={{fontSize: 24}}>Teamwork</Text>
                <Text style={{backgroundColor: 'black', color: 'white'}}>Enterprising</Text>
            </View>

            <View style={{paddingTop: 20}}>
                <View style={styles.box1}>
                    <Text style={[styles.boxText]}>Who We Are</Text>
                </View>
                <View style={styles.box1}>
                    <Text style={styles.boxText}>Our People</Text>
                </View>
                <View style={styles.box1}>
                    <Text style={styles.boxText}>Our Campus</Text>
                </View>
            </View>

            <View style={{flexDirection: 'row', paddingTop: 20}}>
                <View>
                    <Text style={{backgroundColor: 'powderblue', borderWidth: 1, width: 80, textAlign: 'center'}}>Child One</Text>
                </View>
                <View>
                    <Text style={{backgroundColor: 'skyblue', borderWidth: 1, width: 80, textAlign: 'center'}}>Child One</Text>
                </View>
                <View>
                    <Text style={{backgroundColor: 'steelblue', borderWidth: 1, width: 80, textAlign: 'center'}}>Child One</Text>
                </View>
            </View>

            <View style={styles.parent}>
                <View style={{flexDirection: 'row', flex: 3}}>
                    <View style={{backgroundColor: 'powderblue', flex:1}}>
                        <Text style={{flex: 1, textAlign: 'center', borderWidth: 1}}>Child One</Text>
                    </View>
                    <Text style={{flex:3}}></Text>
                </View>
                <Text style={[styles.child, {backgroundColor: 'skyblue'}]}>Child Two</Text>
                <Text style={[styles.child, {backgroundColor: 'steelblue', flex: 2}]}>Child Three</Text>
            </View>

            <View style={{paddingTop: 20, flexDirection: 'row', justifyContent: 'space-between'}}>
                <View style={styles.square1}>
                    <Text style={{textAlign: 'center'}}>Square 1</Text>
                </View>
                <View style={styles.square2}>
                    <Text style={{textAlign: 'center'}}>Square 2</Text>
                </View>
                <View style={styles.square3}>
                    <Text style={{textAlign: 'center'}}>Square 3</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 50,
        marginBottom: 50,
        marginLeft: 20,
        marginRight: 20
    },
    box1: {
        left: 40,
        width: 100,
        height: 100,
        backgroundColor: 'green',
        borderWidth: 1,
        marginBottom: 5,
    },
    boxText: {
        color: 'white',
        textAlign: 'center',
    },
    colBox: {
        top: 40,
        width: 100,
        height: 100,
        borderWidth: 1,
        marginTop: -20,
        marginBottom: 5,
    },
    parent: {
        flex: 1,
        flexDirection: 'column',
        marginTop: 20,
        height: 1
    },
    child: {
        flex: 3,
        textAlign: 'center',
        borderWidth: 1,
    },
    square1: {
        width: 80,
        height: 80,
        backgroundColor: 'skyblue',
        justifyContent: 'center',
    },
    square2: {
        width: 80,
        height: 80,
        backgroundColor: 'lightgreen',
        justifyContent: 'center',
    },
    square3: {
        width: 80,
        height: 80,
        backgroundColor: 'red',
        justifyContent: 'center',
    },
});

export default MyApp;