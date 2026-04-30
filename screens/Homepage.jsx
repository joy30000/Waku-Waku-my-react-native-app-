import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, ImageBackground, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function Carousel() {

  const navigation = useNavigation();

  const [loading, setLoading] = useState(true);


  const [bannerImages, setBannerImages] = useState([]);
  const [popularAnime, setPopularAnime] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [actionAdventureAnime, setActionAdventureAnime] = useState([]);

  const flatListRef = useRef();
  const currentIndex = useRef(0);

  const popularRef = useRef();
  const popularIndex = useRef(0);

  const actionMoviesRef = useRef();
  const actionMoviesIndex = useRef(0);

  const actionAdventureAnimeRef = useRef();
  const actionAdventureAnimeIndex = useRef(0);

  const ITEM_WIDTH = 152; // 140 + 12 margin

  // Fetch API
  useEffect(() => {
    axios.get('https://animewebsite-emwh.onrender.com/home/')
      .then(res => {
        if (res.data && res.data[0]) {
          setBannerImages(res.data[0].banner || []);
          setPopularAnime(res.data[0].popular_anime || []);
          setActionMovies(res.data[0].action_movies || []);
          setActionAdventureAnime(res.data[0].action_adventure_anime || []);
        }
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  // Banner auto scroll
  useEffect(() => {
    if (!bannerImages.length) return;

    const interval = setInterval(() => {
      currentIndex.current =
        currentIndex.current < bannerImages.length - 1
          ? currentIndex.current + 1
          : 0;

      flatListRef.current?.scrollToIndex({
        index: currentIndex.current,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [bannerImages]);

  //  LOADING SCREEN
  if (loading || !bannerImages) {
    return (
      <View >
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }


  // Banner render
  const renderBanner = ({ item }) => (
    <ImageBackground
      source={{ uri: item.background_img }}
      style={styles.banner}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Pressable onPress={() =>
          navigation.navigate('Details', {
            link: `${item.link}`,
          })
        } style={styles.playButton}>
          <Text style={styles.playText}>▶ Play</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );

  //Popular Anime Render
  const renderpopularMoviesItem = ({ item }) => (
    <TouchableOpacity onPress={() =>
      navigation.navigate('Episode', {
        link: `${item.link}`,
      })
    } style={styles.popularCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.popularImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.popularTitle}>{item.title} </Text>
      <View style={styles.popularBadgeContainer}>
        <Text style={styles.popularBadge}>{item.language}</Text>
        <Text style={styles.popularBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );

  //Action anime movies render
  const renderActionMoviesItem = ({ item }) => (
    <TouchableOpacity onPress={() =>
      navigation.navigate('Details', {
        link: `${item.link}`,
      })
    } style={styles.popularCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.popularImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.popularTitle}>{item.title} </Text>
      <View style={styles.popularBadgeContainer}>
        <Text style={styles.popularBadge}>{item.language}</Text>
        <Text style={styles.popularBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );

//Action adventure anime render
  const renderActionAdventureAnimeItem = ({ item }) => (
    <TouchableOpacity onPress={() =>
      navigation.navigate('Details', {
        link: `${item.link}`,
      })
    } style={styles.popularCard}
    >
      <ImageBackground
        source={{ uri: item.img }}
        style={styles.popularImage}
        imageStyle={{ borderRadius: 10 }} />
      <Text numberOfLines={2}
        style={styles.popularTitle}>{item.title} </Text>
      <View style={styles.popularBadgeContainer}>
        <Text style={styles.popularBadge}>{item.language}</Text>
        <Text style={styles.popularBadge}>{item.series}</Text>
      </View>
    </TouchableOpacity>
  );



  return (
    <FlatList style={{ flex: 1 }} data={[{ id: 'screen' }]}
      keyExtractor={(item) => item.id}
      renderItem={() => (

        <View style={{ backgroundColor: '#141414' }}>

          {/*  BANNER */}
          <View>
            <FlatList
              ref={flatListRef}
              data={bannerImages}
              renderItem={renderBanner}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
         />
            <LinearGradient
              pointerEvents="none"
              colors={['transparent', 'rgba(37,37,37,0.6)', '#141414']}
              style={styles.fadeBottom}
            />
          </View>

          {/*  POPULAR */}
          <View style={{ marginTop: 20 }}>

            <View style={styles.popularHeader}>
              <Text style={{ color: '#ffff', fontWeight: 700, fontSize: 20 }}>Popular Anime </Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('category', {
                    type: 'popular_anime',
                    title: 'Popular Anime',
                  })
                }
              >
                <Text style={{ color: '#f56565', fontWeight: 500 }}>View All</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              ref={popularRef}
              data={popularAnime}
              renderItem={renderpopularMoviesItem}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              snapToInterval={ITEM_WIDTH}
              decelerationRate="fast"
              getItemLayout={(data, index) => ({
                length: ITEM_WIDTH,
                offset: ITEM_WIDTH * index,
                index,
              })}
              onMomentumScrollEnd={(e) => {
                const offsetX = e.nativeEvent.contentOffset.x;
                popularIndex.current = Math.round(offsetX / ITEM_WIDTH);
              }}
            />
          </View>


          {/*  ACTION MOVIES */}
          <View style={{ marginTop: 20 }}>
            <View style={styles.popularHeader}>
              <Text style={{ color: '#ffff', fontWeight: 700, fontSize: 20 }}>Action Anime Movies </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('category', {
                    type: 'action_movies',
                    title: 'Action Anime Movies',
                  })
                }
              >
                <Text style={{ color: '#f56565', fontWeight: 500 }}>View All</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              ref={actionMoviesRef}
              data={actionMovies}
              renderItem={renderActionMoviesItem}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              snapToInterval={ITEM_WIDTH}
              decelerationRate="fast"
              getItemLayout={(data, index) => ({
                length: ITEM_WIDTH,
                offset: ITEM_WIDTH * index,
                index,
              })}
              onMomentumScrollEnd={(e) => {
                const offsetX = e.nativeEvent.contentOffset.x;
                popularIndex.current = Math.round(offsetX / ITEM_WIDTH);
              }}
            />
          </View>



          {/*  ACTION ADVENTURE ANIME */}
          <View style={{ marginTop: 20, }}>
            <View style={styles.popularHeader}>
              <Text style={{ color: '#ffff', fontWeight: 700, fontSize: 20 }}>Action Adventure Anime </Text>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('category', {
                    type: 'action_adventure_anime',
                    title: 'Action Adventure Anime'
                  })
                }
              >
                <Text style={{ color: '#f56565', fontWeight: 500 }}>View All</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              ref={actionAdventureAnimeRef}
              data={actionAdventureAnime}
              renderItem={renderActionAdventureAnimeItem}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 16 }}
              snapToInterval={ITEM_WIDTH}
              decelerationRate="fast"
              getItemLayout={(data, index) => ({
                length: ITEM_WIDTH,
                offset: ITEM_WIDTH * index,
                index,
              })}
              onMomentumScrollEnd={(e) => {
                const offsetX = e.nativeEvent.contentOffset.x;
                popularIndex.current = Math.round(offsetX / ITEM_WIDTH);
              }}
              style={{marginBottom:35}}
            />
          </View>


        </View>

      )} />

  );
}


const styles = StyleSheet.create({
  //  BANNER
  banner: {
    width: width,
    height: 300,
    justifyContent: "flex-end",
  },

  content: {
    position: "absolute",
    bottom: 60,
    left: 10,
    width: "95%",
  },

  title: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#fff",
    textDecorationLine: "underline",
    textDecorationColor: "#e50914",
    textShadowColor: "#e50914",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },

  description: {
    color: "#fff",
    marginTop: 12,
    width: "80%",
    fontWeight: "600",
    textShadowColor: "#535c60",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },

  playButton: {
    width: 150,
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

  fadeBottom: {
    height: 120,
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: '100%',
  },

  //  popular / POPULAR SECTION
  popularContainer: {
    marginTop: 16,
    position: "relative", 
  },

  popularHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 10,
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
  },

  popularImage: {
    width: "100%",
    height: 170,
  },

  popularTitle: {
    color: "white",
    marginTop: 6,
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

 });