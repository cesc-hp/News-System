import Audio from './elementType/audio'
import Picture from './elementType/picture'
import Texto from './elementType/texto'
import TitleTexto from './elementType/titleTexto'
import Video from './elementType/video'

export default {
  id: Number,
  name: String,
  isBasic: Boolean,
  idInfElemFather: Number,
  audio: Audio,
  picture: Picture,
  text: Texto,
  titleTexto: TitleTexto,
  video: Video
}
