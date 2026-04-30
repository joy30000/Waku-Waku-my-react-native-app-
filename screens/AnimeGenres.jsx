import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function AnimeGenres() {
  
const navigation = useNavigation();

const route = useRoute();

  const {link, title} = route.params;

  const [loading, setLoading] = useState([]);
  const [genreResult, setGenreResult] = useState(null)

  const AnimeGenreRef = useRef();
  const popularIndex = useRef(0);

  useEffect(() => {
    axios
      .get(
        // 'https://animewebsite-emwh.onrender.com/home/anime_shounene?url=https://9anime.org.lv/genres/action/'
        `https://animewebsite-emwh.onrender.com/home/anime_shounene?url=${link}`
      )
      .then(res => {
        const data = res.data;
    //    console.log(data);

        setGenreResult(data);

      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  //  LOADING SCREEN
  if (loading || !genreResult) {
    return (
      <View >
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }



  const renderGenreAnime = ({ item }) => (
    <TouchableOpacity onPress={() =>
                  navigation.navigate('Details', {
                    link:`${item.link}`,                   
                  })
                }
    style={styles.genreCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.genreImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.genreTitle}>{item.title} </Text>
      <View style={styles.genreBadgeContainer}>
        <Text style={styles.genreBadge}>{item.language}</Text>
        <Text style={styles.genreBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );


  return (
    <View style={{ flex: 1, alignItems: 'center' }}>
<Text style={styles.title}>{title}</Text>
      <View style={styles.flatlistParentConatiner}>
        <FlatList
          ref={AnimeGenreRef}
          data={genreResult}
          renderItem={renderGenreAnime}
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
 title:{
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
  genreCard: {
    position: "relative",
    backgroundColor: '#141414',
    width: 140,
    height: 250,
    borderRadius: 10,
    // marginRight: 12,
  },

  genreImage: {
    width: "100%",
    height: 170,
  },

  genreTitle: {
    color: "white",
    marginTop: 6,
    fontWeight: "600",
    paddingLeft: 10,
    paddingRight: 10,
  },

  genreBadgeContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    padding: 10,
  },

  genreBadge: {
    backgroundColor: "#e50914",
    color: "white",
    fontSize: 10,
    fontWeight: 800,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
})