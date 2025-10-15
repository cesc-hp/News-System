export default ({ route, app, from, error }) => {
  if (
    app.$auth.$state.loggedIn &&
    app.$auth.$state.user &&
    app.$auth.$state.user.roles
  ) {
    const isAdmin = app.$auth.$state.user.roles.includes('Administrator')
    const adminRequired = route.meta.some((meta) => meta.requiresAdmin)
    // console.log('Is Admin: ', isAdmin)
    // console.log('Admin required', adminRequired)
    if (adminRequired && !isAdmin) {
      error({
        message: 'You are not allowed ',
        statusCode: 403
      })
    }
  }
}
