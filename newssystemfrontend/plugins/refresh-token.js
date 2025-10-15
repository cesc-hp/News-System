import dayjs from 'dayjs'
export default ({ app }) => {
  try {
    const expirationDate = app.store.state.tokenExpiration
      ? dayjs(app.store.state.tokenExpiration)
      : dayjs().add(60000 * 2)
    // eslint-disable-next-line no-console
    console.log('Calculating tokenExpiration', expirationDate)
    setTimeout(() => {
      app.$axios
        .post('/Account/RefreshToken')
        .then((response) => {
          this.store.commit('defineAppUser', {
            userName: response.data.userName,
            email: response.data.email,
            fullName: response.data.fullName,
            avatar: response.data.avatar,
            roles: response.data.roles
          })
          this.store.commit(
            'defineTokenExpiration',
            response.data.refreshTokenExpiration
          )
        })
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.log(err)
        })
        .finally(() => {})
    }, expirationDate.diff(dayjs()))
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(error)
  }
}
