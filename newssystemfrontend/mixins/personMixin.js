const idRule = /^[A-Za-z0-9]{8,20}$/

const phoneRule =
  /^(\(\+?\d{2,3}\)[*|\s|\-|.]?(([\d][*|\s|\-|.]?){6})(([\d][\s|\-|.]?){2})?|(\+?[\d][\s|\-|.]?){8}(([\d][\s|\-|.]?){2}(([\d][\s|\-|.]?){2})?)?)$/

export default {
  data() {
    return {
      users: [],
      readingSpeeds: []
    }
  },
  created() {
    // this.loadAppUsers()
    this.loadAnnouncerReadingSpeeds()
  },
  methods: {
    loadAppUsers() {
      this.$axios
        .get(
          `${this.$store.state.APP_BASE_URL}${this.$store.state.API_IDENTITY_PREFIX}/Users`
        )
        .then((result) => {
          this.users = result.data.users
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    },
    loadAnnouncerReadingSpeeds() {
      this.$axios
        .get(`${this.confReadingSpeeds}`)
        .then((result) => {
          this.readingSpeeds = result.data
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: `Error: ${error.message}`,
            type: 'is-danger'
          })
        })
    }
  },
  computed: {
    phoneRule() {
      return phoneRule
    },
    idRule() {
      return idRule
    },
    appUsers() {
      return this.users
    },
    confReadingSpeeds() {
      return `/Configuration/ReadingSpeed`
    }
  }
}
