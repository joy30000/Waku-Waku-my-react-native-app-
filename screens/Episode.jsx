import { useRoute } from '@react-navigation/native';
import axios from 'axios';
import { useEffect, useRef, useState, } from 'react';
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { WebView } from 'react-native-webview';
// import InAppBrowser from 'react-native-inappbrowser-reborn';
// import { WebView } from "react-native-webview";


const extractIframeSrc = (html) => {
  const match = html.match(/src="([^"]+)"/);
  return match ? match[1] : null;
};

export default function EpisodePage() {

  const route = useRoute();

  const { link } = route.params;

  const scrollRef = useRef(null);

  const [animeEpisode, setAnimeEpisode] = useState(null)

  const [streamUrl, setStreamUrl] = useState(null);

  const [loading, setLoading] = useState(true);

  const [videoUrl, setVideoUrl] = useState(null);
const allowedUrl = videoUrl;
  useEffect(() => {
    axios
      .get(
        // 'https://animewebsite-emwh.onrender.com/home/anime_episode?url=https://9anime.org.lv/one-piece-log-fish-man-island-saga-episode-2/'
        `https://animewebsite-emwh.onrender.com/home/anime_episode?url=${link}`
      )
      .then(res => {
        const data = res.data[0];
        setAnimeEpisode(data);

      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  //  LOADING SCREEN
  if (loading || !animeEpisode) {
    return (
      <View >
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }


  const rawHtml = animeEpisode.video_src;
  const url = extractIframeSrc(rawHtml);

  const decodedHtml = rawHtml
    .replace(/\\u003C/g, "<")
    .replace(/\\u003E/g, ">")
    .replace(/\\u0026/g, "&");
  // console.log(decodedHtml);




  const openVideo = (animeEpisode) => {
    const url = animeEpisode?.video_src
      ?.match(/src="([^"]+)"/)?.[1]
      ?.replace(/&amp;/g, "&");

    console.log("Video URL:", url);

    if (url) {
      setVideoUrl(url);
    }
  };




  return (


    <View style={{ flex: 1 }}>

      {/* <Button style={{backgroundColor:'#f56565',color:"#ffff", fontWeight:700}}
        title="Play Episode"
        onPress={() => openVideo(animeEpisode)}
      /> */}
      <Pressable style={{backgroundColor:'#f56565',padding:7,alignItems:'center'}}  onPress={() => openVideo(animeEpisode)}>
      <Text style={{color:'#ffff',fontWeight:700,fontSize:25}}>Play Episode</Text>
      </Pressable>

      {videoUrl && (
        <View style={{ flex: 1, height: 300,marginBottom:35 }}>
          <WebView
            source={{ uri: videoUrl }}
            style={{ flex: 1 }}
            javaScriptEnabled
            domStorageEnabled
            allowsFullscreenVideo
             onShouldStartLoadWithRequest={(request) => {
    return request.url.startsWith(allowedUrl);
  }}
          />
        </View>
      )}

    </View>
  )
}
const { height } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141414',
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
  //  webview: {
  //     height: height * 0.4,
  //     width: "100%",
  //   },
})



// import React from "react";
// import { View, Text } from "react-native";

// export default function Episode() {
//   return (
//     <View style={{ flex: 1, backgroundColor: "black", justifyContent: "center", alignItems: "center" }}>
//       <Text style={{ color: "white" }}>Episode Screen Working</Text>
//     </View>
//   );
// }