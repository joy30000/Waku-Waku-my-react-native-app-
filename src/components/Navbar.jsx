import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';




const navbar = () => {
    const navigation = useNavigation();

    

     const [isVisible, setIsVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');


  const expand = () => {
    setIsVisible(prev => !prev);
  };

  // const handleSearch = () => {
  //   navigation.navigate('Search', {
  //     category: searchQuery,
  //   });

  return (
    <View>
    <View style={styles.navbarDiv}>
      <Pressable    onPress={() =>
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    })
  }>
        <Image source={require('../../assets/images/home_icon.webp')} style={styles.homeIconWebp} />
      </Pressable>
     <View style={styles.headingDiv}>
        <Image source={require('../../assets/images/anya.png')} style={styles.anyaPng} />
        <Text style={styles.navbarHeading}>Waku! Waku!</Text>
        <Image source={require('../../assets/images/bond.png')} style={styles.bondPng} />
      </View>
      <Pressable onPress={expand}>
        <Image source={require('../../assets/images/detective_anya.png')} style={styles.detectiveAnyaPng} />
      </Pressable>
    </View>
   
{isVisible && (
   <View style={styles.container}>
             <TextInput
          style={styles.input}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search..."
        />
       
     <Pressable onPress={() =>
    navigation.push('Search', {
      search: encodeURIComponent(searchQuery),
      query: (searchQuery),
    })
  }>
        <Image source={require('../../assets/images/detective_anya.png')} style={styles.detectiveAnyaPng} />
      </Pressable>

   
    </View>
)}
      
    </View>
     
  )
}

export default navbar

const styles = StyleSheet.create({
  navbarDiv: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'black',
    // backgroundColor: '#141414',
    backgroundColor:'#000',
    marginTop:35,

  },
  homeIconWebp: {
    height: 30,
    width: 30,
  },

  headingDiv: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  anyaPng: {
    height: 50,
    width: 50,
  },
  navbarHeading: {

    fontSize: 24,      // text-2xl
    color: 'red',      // text-red-500
    fontWeight: 'bold'
  },

  bondPng: {
    height: 50,
    width: 50,
  },

  detectiveAnyaPng: {
    height: 50,
    width: 50,
  },
  
container: {
  padding:10,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:'#141414',
  },
  input: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    color:'#ccc',
    padding: 8,
    flex: 1,
    marginRight: 10,
  },
  image: {
    height: 56,
    width: 56,
  },
 
})