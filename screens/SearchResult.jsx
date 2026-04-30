import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


import axios from 'axios';

export default function SearchResult() {
const navigation = useNavigation();
   const route = useRoute();
      const { search, query} = route.params;

    const [loading, setLoading] = useState([]);
    const [searchAnime, setsearchAnime] = useState([]);

  const AnimesearchRef = useRef();
  const popularIndex = useRef(0);

  useEffect(() => {
    axios
      .get(
        // 'https://animewebsite-emwh.onrender.com/home/'
        `https://animewebsite-emwh.onrender.com/home/search?name=${search}`
      )
      .then(res => {
        const data = res.data;
        setsearchAnime(res.data || []);
      //  console.log(data);

        // setGenreResult(data);

      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  //  LOADING SCREEN
  if (loading || !searchAnime) {
    return (
      <View >
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    )
  }

  //no data
  if(searchAnime?.length === 0){
    return(
    <Text style={styles.noData}>No Data Available !</Text>
    )
  }
    
    



  const rendersearchAnime = ({ item }) => (
    <TouchableOpacity onPress={() =>
                  navigation.navigate('Details', {
                    link:`${item.link}`,                   
                  })
                }
    style={styles.searchCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.searchImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.searchTitle}>{item.title} </Text>
      <View style={styles.searchBadgeContainer}>
        <Text style={styles.searchBadge}>{item.language}</Text>
        <Text style={styles.searchBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );

    return(
         
         <View style={{ flex: 1, alignItems: 'center' }}>
        <Text style={styles.query}>{query}</Text>
               <View style={styles.flatlistParentConatiner}>
                 <FlatList
                   ref={AnimesearchRef}
                   data={searchAnime}
                   renderItem={rendersearchAnime}
                   keyExtractor={(item, index) => index.toString()}
                   numColumns={2}
                   // 1. Horizontal Gap: This styles the row container
                   columnWrapperStyle={styles.flatlistRow}
         
                   // 2. Vertical Gap: This adds space between rows
                   ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
                   showsVerticalScrollIndicator={false}
                   contentContainerStyle={{ paddingHorizontal: 16 }}
                    style={{marginBottom:35}}
                 />
               </View>
             </View>
    );
   
}



const styles = StyleSheet.create({
  noData:{
    color:'#ffffff',
     fontSize:30,
    fontWeight:'700',
    textDecorationLine:'underline',
    marginTop:15,
    textAlign:'center',
    marginTop:20,
  },
  query:{
    color:'#ffffff',
     fontSize:30,
    fontWeight:'700',
    textDecorationLine:'underline',
    marginTop:15,
  },
    flatlistParentConatiner: {
    flex: 1,
    width: '90%',
    marginTop:50,
  },
  flatlistRow: {
    justifyContent: 'space-between',
  },
  searchCard: {
    position: "relative",
    backgroundColor: '#141414',
    width: 140,
    height: 250,
    borderRadius: 10,
    // marginRight: 12,
  },

  searchImage: {
    width: "100%",
    height: 170,
  },

  searchTitle: {
    color: "white",
    marginTop: 6,
    fontWeight: "600",
    paddingLeft: 10,
    paddingRight: 10,
  },

  searchBadgeContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    padding: 10,
  },

  searchBadge: {
    backgroundColor: "#e50914",
    color: "white",
    fontSize: 10,
    fontWeight: 800,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
})