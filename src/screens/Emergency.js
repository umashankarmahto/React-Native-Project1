import { Image, Linking, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Emergency = ({navigation}) => {


    // Phone numbers for emergency services (adjust based on your region)
    const emergencyNumbers = {
        police: '100',
        ambulance: '102',
        fire: '101',
        others: '112' // General emergency number, could vary by region
    };
    

    const handleDial = (service) => {
        const phoneNumber = emergencyNumbers[service];
        if (phoneNumber) {
          Linking.openURL(`tel:${phoneNumber}`)
            .catch(err => {
              Alert.alert("Error", "Unable to make the call.");
            });
        }
      };


    return (
        <SafeAreaView>
              
              <View style={{flexDirection:'column'}}>
              <View style={styles.container}>
      <Text style={styles.title}>Quick Dial Emergency Services</Text>
      
      <View style={{flexDirection:'row',width:'100%',height:'auto'}}>
                    
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleDial('police')}
                >
                    <Image source={require('../../assets/images/police.png')} style={{width:60,height:50}} />
                    <Text style={styles.buttonText}>Police (100)</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => handleDial('ambulance')}
                >
                    <Image source={require('../../assets/images/ambulance.png')} style={{width:60,height:50}} />
                    <Text style={styles.buttonText}>Ambulance (102)</Text>
                </TouchableOpacity>
      </View>

      <View style={{flexDirection:'row',width:'100%',height:'auto'}}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => handleDial('fire')}
            >
                 <Image source={require('../../assets/images/fire.png')} style={{width:60,height:50}} />
                <Text style={styles.buttonText}>Fire Station (101)</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => handleDial('others')}
            >
                 <Image source={require('../../assets/images/other.png')} style={{width:60,height:50}} />
                <Text style={styles.buttonText}>Other Emergency (112)</Text>
            </TouchableOpacity>
       </View> 
      
    </View>
              </View>

           

        </SafeAreaView>
    );
  };

  const styles = StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f5f5f5',
      display:'flex',
      
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 30,
      marginTop:30,padding:10
    },
    button: {
      backgroundColor: '#007BFF',
      padding: 15,
      marginVertical: 10,
      width: '80%',
      alignItems: 'center',
      borderRadius: 10,
      flex:1,margin:10
    },
    buttonText: {
      fontSize: 14,
      color: '#fff',
      fontWeight: '600',
    },
  });
  
  export default Emergency;