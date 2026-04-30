import { useEffect, useRef, useState } from 'react';
import { FlatList, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { useNavigation, useRoute } from '@react-navigation/native';

import axios from 'axios';

export default function AnimeCategory() {
const navigation = useNavigation();
    const route = useRoute();

  const { type, title } = route.params;


    const [loading, setLoading] = useState([]);
    const [categoryAnime, setCategoryAnime] = useState([]);

  const AnimeCategoryRef = useRef();
  const popularIndex = useRef(0);

  useEffect(() => {
    axios
      .get(
        'https://animewebsite-emwh.onrender.com/home/'
      )
      .then(res => {
        const data = res.data;
        // setCategoryAnime(res.data[0].popular_anime || []);
        const key = `${type}`;
         setCategoryAnime(res.data[0][key] || []);
      //  console.log(data);

        setGenreResult(data);

      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  //  LOADING SCREEN
  if (loading || !categoryAnime) {
    return (
      <View >
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }



  const renderCategoryAnime = ({ item }) => (
    <TouchableOpacity  onPress={() =>
                  navigation.navigate('Details', {
                    link:`${item.link}`,                   
                  })
                }
    style={styles.categoryCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.categoryImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.categoryTitle}>{item.title} </Text>
      <View style={styles.categoryBadgeContainer}>
        <Text style={styles.categoryBadge}>{item.language}</Text>
        <Text style={styles.categoryBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );

    return(
         
         <View style={{ flex: 1, alignItems: 'center' }}>
         <Text style={styles.title}>{title}</Text>
         {/* <Text style={{color:'white'}}>{JSON.stringify(route.params)}</Text> */}
               <View style={styles.flatlistParentConatiner}>
                 <FlatList
                   ref={AnimeCategoryRef}
                   data={categoryAnime}
                   renderItem={renderCategoryAnime}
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
    flatlistParentConatiner: {
    flex: 1,
    width: '90%',
    marginTop:50,
  },
  title:{
    color:'#ffffff',
     fontSize:30,
    fontWeight:'700',
    textDecorationLine:'underline',
    marginTop:15,
  },
  flatlistRow: {
    justifyContent: 'space-between',
  },
  categoryCard: {
    position: "relative",
    backgroundColor: '#141414',
    width: 140,
    height: 250,
    borderRadius: 10,
    // marginRight: 12,
  },

  categoryImage: {
    width: "100%",
    height: 170,
  },

  categoryTitle: {
    color: "white",
    marginTop: 6,
    fontWeight: "600",
    paddingLeft: 10,
    paddingRight: 10,
  },

  categoryBadgeContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    padding: 10,
  },

  categoryBadge: {
    backgroundColor: "#e50914",
    color: "white",
    fontSize: 10,
    fontWeight: 800,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
})