import { useNavigation, useRoute } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';

export default function AnimeDetailPage() {

  const navigation = useNavigation();

  const route = useRoute();

  const { link } = route.params;

  const ITEM_WIDTH = 152;

  const [animeDetail, setAnimeDetail] = useState(null);
  const [similarAnime, setSimilarAnime] = useState([]);

  const [loading, setLoading] = useState(true);

  const similarAnimeRef = useRef(null);
  const similarAnimeIndex = useRef(0);

  const scrollRef = useRef(null);
  const [episodeY, setEpisodeY] = useState(0);


  useEffect(() => {
    axios
      .get(
        `https://animewebsite-emwh.onrender.com/home/anime_detail?url=${link}`
      )
      .then(res => {
        const data = res.data[0];
        setAnimeDetail(data);
        setSimilarAnime(data?.Similar_Anime_List || []);
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  //  LOADING SCREEN
  if (loading || !animeDetail) {
    return (
      <View style={styles.container}>
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }

  //function scroll to episode section
  const scrollToEpisodes = () => {
    scrollRef.current?.scrollTo({
      y: episodeY,
      animated: true,
    });
  };

  //  RENDER SIMILAR ANIME
  const renderSimilarAnimeItem = ({ item }) => (
    <TouchableOpacity onPress={() =>
      navigation.push('Details', {
        link: `${item.link}`,
      })
    }
      style={styles.popularCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={{ width: '100%', height: 160, borderRadius: 10, overflow: 'hidden' }}
      />
      <Text style={styles.popularTitle} numberOfLines={2}>
        {item.title}
      </Text>
       <View style={styles.popularBadgeContainer}>
              <Text style={styles.popularBadge}>{item.language}</Text>
              <Text style={styles.popularBadge}>{item.series}</Text>
            </View>
    </TouchableOpacity>
  );


  return (
    <ScrollView ref={scrollRef} style={styles.container}>

      {/* COVER IMAGE */}
      <ImageBackground source={{ uri: animeDetail.cover_img }} style={styles.cover}>
        <Image source={{ uri: animeDetail.img }} style={styles.poster} />
        <LinearGradient
          colors={['transparent', 'rgba(37,37,37,0.6)', '#141414']}
          style={styles.fadeBottom}
        />
      </ImageBackground>

      {/*  Anime content */}
      <View style={styles.content}>
        {/* TITLE */}
        <Text style={styles.title}>{animeDetail.title}</Text>
        {/* GENRES */}
        <View style={styles.genreContainer}>
          {animeDetail.genres?.map((g, index) => (
            <Pressable onPress={() =>
              navigation.navigate('Genres', {
                link: `${g.link}`,
                title: `${g.text}`,
              })
            } key={index} style={styles.genre}>
              <Text style={styles.genreText}>{g.text}</Text>
            </Pressable>
          ))}
        </View>

        {/* PLAYBUTTON */}
        <Pressable style={styles.playButton} onPress={scrollToEpisodes}>
          <Text style={styles.playText}>▶ Play</Text>
        </Pressable>

        {/* STATUS */}
        <Text style={styles.status}>
          {animeDetail.status.replace(/<[^>]+>/g, '')}
        </Text>

        {/* DESCRIPTION */}
        <Text style={styles.heading}>Description</Text>
        <Text style={styles.description}>
          {animeDetail.description.replace(/<[^>]+>/g, '')}
        </Text>

        <View
          onLayout={(event) => {
            setEpisodeY(event.nativeEvent.layout.y);
          }}
        >
          {/* EPISODES */}
          <Text style={styles.heading}>Episodes</Text>
          {animeDetail.episodes?.map((ep, index) => (
            <Pressable onPress={() =>
              navigation.navigate('Episode', {
                link: `${ep.url}`,
              })
            }
              key={index} style={styles.episodeRow}>
              <Text style={styles.episodeText}>
                Ep {ep.episode_number}
              </Text>
              <Text style={styles.episodeText}>{ep.release_date}</Text>
              <Text style={styles.badge}>{ep.sub_status}</Text>
            </Pressable>
          ))}
        </View>



        {/* SIMILAR ANIME */}
        <Text style={styles.heading}>Similar Anime</Text>

        <FlatList
          ref={similarAnimeRef}
          data={similarAnime}
          renderItem={renderSimilarAnimeItem}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={ITEM_WIDTH}
          decelerationRate="fast"
          onMomentumScrollEnd={e => {
            const offsetX = e.nativeEvent.contentOffset.x;
            similarAnimeIndex.current = Math.round(offsetX / ITEM_WIDTH);
          }}
          style={{ marginTop: 20}}
        />

      </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#141414',
  },
  cover: {
    position: 'relative',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  poster: {
    height: 200,
    width: 140,
    borderWidth: 3,
    borderColor: '#e50914',
  },

  fadeBottom: {
    height: 120,
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
  },

  //anime content
  content: {
    padding: 10,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 5,
  },
  genre: {
    backgroundColor: '#2f2f2f',
    padding: 5,
    borderRadius: 4,
  },
  genreText: {
    color: '#fff',
  },
  playButton: {
    width: '100%',
    borderWidth: 2,
    borderColor: "#ef4444",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginTop: 12,
    justifyContent: "center",
    alignItems: "center",
    padding: 6,
  },

  playText: {
    color: "#000",
    fontWeight: "600",
  },
  status: {
    color: '#ccc',
    marginTop: 10,
  },
  heading: {
    color: '#fff',
    fontSize: 20,

    fontWeight: 'bold',
    textDecorationLine: 'underline',
    marginTop: 20,
  },
  description: {
    color: '#ccc',
    marginTop: 10,
  },
  episodeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  episodeText: {
    color: '#fff',
  },
  badge: {
    backgroundColor: 'red',
    color: '#fff',
    paddingHorizontal: 6,
    borderRadius: 4,
  },



  //  SIMILAR ANIME SECTION
  popularContainer: {
    marginTop: 16,
    position: "relative",
  },

  popularHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    alignItems: "center",

  },

  popularHeading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },

  popularViewAll: {
    color: "#e50914",
  },

  popularCard: {
    position: "relative",
    backgroundColor: '#141414',
    width: 140,
    height: 250,
   
    borderRadius: 10,
    marginRight: 12,
    marginBottom:15,
  },

  popularImage: {
    width: "100%",
    height: 170,
  },

  popularTitle: {
    color: "white",

    fontWeight: "600",
    paddingLeft: 10,
    paddingRight: 10,
  },

  popularBadgeContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
    padding: 10,
  },

  popularBadge: {
    backgroundColor: "#e50914",
    color: "white",
    fontSize: 10,
    fontWeight: 800,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
})