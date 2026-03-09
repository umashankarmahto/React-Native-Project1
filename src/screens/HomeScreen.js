import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { Colors } from "react-native/Libraries/NewAppScreen";

const HomeScreen = ({navigation}) => {
    return (
        <SafeAreaView>
              
              <View>
                <Text>Welcome to Homepage</Text>
              </View>
              <TouchableOpacity style={{padding:10,margin:20,backgroundColor:'blue'}} onPress={()=>navigation.navigate('project')}>
                <Text>Click Profile</Text>
              </TouchableOpacity>

        </SafeAreaView>
    );
  };
  
  export default HomeScreen;