import Picture from './elementType/picture'

export default {
  id: Number,
  name: String,
  lastName: String,
  foto: Picture,
  avatar: String,
  ci: Number,
  movil: Number,
  address: String,
  systemUser: Boolean,
  isAnnouncer: {
    type: Boolean,
    wordXMin: Number
  },
  isJournalist: Boolean,
  isTransmitter: Boolean
}
