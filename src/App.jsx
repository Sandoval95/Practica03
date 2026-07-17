import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  ScrollView,
  Image,
  View,
  Share,
  TouchableOpacity,
} from "react-native";
import { Col, Row, Grid } from "react-native-easy-grid";
import { EstilosGeneral } from "./styles.js";
import BotonR from "./componentes/BotonR.jsx";
import Slider from "@react-native-community/slider";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useEffect, useState } from "react";
import { img1, img2, img3, img4, img5 } from "./Imagenes.js";
import { audio1, audio2, audio3, audio4, audio5 } from "./Audio.js";
import { video1, video2, video3, video4, video5 } from "./Video.js";
import { useVideoPlayer, VideoView } from "expo-video";

const lista = [
  {
    titulo: "Radical Sonora",
    nombre: "Planeta Sur",
    artista: "Enrique Bunbury",
    year: "1997",
    img: img1,
    fondo: "#4db5fa",
    cancion: audio1,
    video: video1,
  },
  {
    titulo: "Pequeño",
    nombre: "Infinito",
    artista: "Enrique Bunbury",
    year: "1999",
    img: img2,
    fondo: "#4564f0",
    cancion: audio2,
    video: video2,
  },
  {
    titulo: "Flamingos",
    nombre: "Contar Conmigo",
    artista: "Enrique Bunbury",
    year: "2002",
    img: img3,
    fondo: "#969696",
    cancion: audio3,
    video: video3,
  },
  {
    titulo: "El Viaje a Ninguna Parte",
    nombre: "Lo que queda por vivir",
    artista: "Enrique Bunbury",
    year: "2004",
    img: img4,
    fondo: "#f844ef",
    cancion: audio4,
    video: video4,
  },
  {
    titulo: "Hellville de Luxe",
    nombre: "Si no fuera por ti",
    artista: "Enrique Bunbury",
    year: "2008",
    img: img5,
    fondo: "#eb1616",
    cancion: audio5,
    video: video5,
  },
];

const App = () => {
  const [icono, setIcono] = useState(false);
  const [posicion, setPosicion] = useState(0);

  const [aleatorio, setAleatorio] = useState(false);
  const [repetir, setRepetir] = useState(0);

  const [mostrarVideo, setMostrarVideo] = useState(false);
  const [mostrarInfo, setMostrarInfo] = useState(false);
  const [mostrarPlaylist, setMostrarPlaylist] = useState(false);
  const [playlist, setPlaylist] = useState(lista);
  const cancion = useAudioPlayer(lista[posicion].cancion);

  const video = useVideoPlayer(lista[0].video, (player) => {
    player.loop = false;
    player.muted = true;
  });

  const status = useAudioPlayerStatus(cancion);

  const play = () => {
    if (icono) {
      cancion.pause();
      video.pause();

      setIcono(false);
    } else {
      cancion.play();

      if (mostrarVideo) {
        video.play();
      }

      setIcono(true);
    }
  };

  const siguiente = () => {
    cancion.pause();
    video.pause();

    let nuevaPosicion;

    if (aleatorio) {
      do {
        nuevaPosicion = Math.floor(Math.random() * lista.length);
      } while (nuevaPosicion === posicion);

      setPosicion(nuevaPosicion);
    } else {
      if (posicion + 1 >= lista.length) {
        setPosicion(0);
      } else {
        setPosicion(posicion + 1);
      }
    }
  };

  const anterior = () => {
    cancion.pause();
    video.pause();

    if (posicion - 1 < 0) {
      setPosicion(lista.length - 1);
    } else {
      setPosicion(posicion - 1);
    }
  };

  useEffect(() => {
    cancion.replace(lista[posicion].cancion);
    cancion.play();

    video.replace(lista[posicion].video);

    if (mostrarVideo) {
      video.play();
    }

    setIcono(true);
  }, [posicion]);

  useEffect(() => {
    if (status.didJustFinish) {
      if (repetir === 1) {
        cancion.seekTo(0);
        cancion.play();
      } else {
        siguiente();
      }
    }
  }, [status.didJustFinish]);

  const minSeg = (ms) => {
    const minutos = Math.floor(ms / 60);

    const segundos = Math.floor(ms % 60);

    return `${minutos}:${segundos < 10 ? "0" : ""}${segundos}`;
  };

  const compartirCancion = async () => {
    try {
      const resultado = await Share.share({
        title: lista[posicion].titulo,
        message:
          `Estoy escuchando:\n\n` +
          `Canción: ${lista[posicion].nombre}\n` +
          `Álbum: ${lista[posicion].titulo}\n` +
          `Artista: ${lista[posicion].artista}\n` +
          `Año: ${lista[posicion].year}`,
      });

      if (resultado.action === Share.sharedAction) {
        console.log("Canción compartida");
      } else if (resultado.action === Share.dismissedAction) {
        console.log("Se canceló el compartir");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        {
          backgroundColor: lista[posicion].fondo,
        },
      ]}
    >
      <StatusBar style="auto" />

      <Grid style={{ marginTop: 100 }}>
        <Row style={{ marginTop: 20, alignItems: "center" }}>
          <Col size={4} style={{ alignItems: "center" }}>
            <View style={styles.contenedorAlbum}>
              {mostrarVideo ? (
                <VideoView
                  player={video}
                  style={styles.video}
                  allowsFullscreen
                  allowsPictureInPicture
                  nativeControls
                />
              ) : (
                <Image style={styles.img} source={lista[posicion].img} />
              )}
            </View>
          </Col>

          {mostrarInfo && (
            <Col
              size={5}
              style={{
                justifyContent: "center",
                backgroundColor: "rgba(255,255,255,0.15)",
                borderRadius: 12,
                padding: 12,
                marginHorizontal: 10,
              }}
            >
              <Text
                style={{
                  color: "#FFF",
                  fontSize: 18,
                  fontWeight: "bold",
                  marginBottom: 10,
                }}
              ></Text>
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>Álbum</Text>
              <Text style={{ color: "#FFF", marginBottom: 8 }}>
                {lista[posicion].titulo}
              </Text>
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>Canción</Text>
              <Text style={{ color: "#FFF", marginBottom: 8 }}>
                {lista[posicion].nombre}
              </Text>
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>Artista</Text>
              <Text style={{ color: "#FFF", marginBottom: 8 }}>
                {lista[posicion].artista}
              </Text>
              <Text style={{ color: "#FFF", fontWeight: "bold" }}>Año</Text>
              <Text style={{ color: "#FFF", marginBottom: 8 }}>
                {lista[posicion].year}
              </Text>
              <Text style={{ color: "#FFF", fontWeight: "bold" }}></Text>
              <Text style={{ color: "#FFF" }}>{minSeg(status.duration)}</Text>
            </Col>
          )}
        </Row>

        <Row style={styles.center}>
          <Col>
            <BotonR
              icono={mostrarVideo ? "image" : "videocam"}
              funcion={() => {
                const nuevoEstado = !mostrarVideo;

                setMostrarVideo(nuevoEstado);

                if (nuevoEstado) {
                  video.play();
                } else {
                  video.pause();
                }
              }}
            />
          </Col>
        </Row>

        <Row style={{ marginHorizontal: 20 }}>
          <Col>
            <Text style={styles.artista}>{minSeg(status.currentTime)}</Text>
          </Col>

          <Col style={{ alignItems: "flex-end" }}>
            <Text style={styles.artista}>{minSeg(status.duration)}</Text>
          </Col>
        </Row>

        <Row>
          <Col>
            <Slider
              minimumValue={0}
              maximumValue={status.duration}
              value={status.currentTime}
              onSlidingComplete={(value) => {
                cancion.seekTo(value);
              }}
            />
          </Col>
        </Row>

        <Row style={styles.center}>
          <Col style={{ alignItems: "center" }}>
            <BotonR
              icono="shuffle"
              color={aleatorio ? "#00FF00" : "#FFFFFF"}
              funcion={() => {
                setAleatorio(!aleatorio);
              }}
            />
          </Col>

          <Col style={{ alignItems: "center" }}>
            <BotonR
              icono="list"
              funcion={() => setMostrarPlaylist(!mostrarPlaylist)}
            />
          </Col>

          <Col style={{ alignItems: "center" }}>
            <BotonR
              icono="information-circle"
              funcion={() => setMostrarInfo(!mostrarInfo)}
            />
          </Col>

          <Col style={{ alignItems: "center" }}>
            <BotonR icono="share-social" funcion={compartirCancion} />
          </Col>

          <Col style={{ alignItems: "center" }}>
            <BotonR
              icono={repetir > 0 ? "repeat" : "repeat-outline"}
              color={repetir > 0 ? "#00FF00" : "#FFFFFF"}
              funcion={() => {
                if (repetir === 0) {
                  setRepetir(1);
                } else if (repetir === 1) {
                  setRepetir(2);
                } else {
                  setRepetir(0);
                }
              }}
            />
          </Col>
        </Row>
        <Row style={styles.center}>
          <Col style={{ alignItems: "flex-end" }}>
            <BotonR icono="play-skip-back" funcion={anterior} />
          </Col>

          <Col style={{ alignItems: "center" }}>
            <BotonR icono={icono ? "pause" : "play"} funcion={play} />
          </Col>

          <Col style={{ alignItems: "flex-start" }}>
            <BotonR icono="play-skip-forward" funcion={siguiente} />
          </Col>
        </Row>
        {mostrarPlaylist && (
          <View
            style={{
              marginTop: 20,
              marginHorizontal: 20,
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 15,
              padding: 15,
            }}
          >
            <Text
              style={{
                color: "#FFF",
                fontSize: 20,
                fontWeight: "bold",
                marginBottom: 15,
              }}
            >
              Playlist
            </Text>

            {lista.map((item, index) => (
              <TouchableOpacity key={index} onPress={() => setPosicion(index)}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <Image
                    source={item.img}
                    style={{
                      width: 55,
                      height: 55,
                      borderRadius: 8,
                    }}
                  />

                  <View style={{ marginLeft: 15 }}>
                    <Text
                      style={{
                        color: posicion === index ? "#00FF00" : "#FFF",
                        fontWeight: "bold",
                      }}
                    >
                      {item.titulo}
                    </Text>

                    <Text style={{ color: "#DDD" }}>{item.artista}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </Grid>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  ...EstilosGeneral,

  video: {
    width: 300,

    height: 300,

    borderRadius: 15,
  },
});
