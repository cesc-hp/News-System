<template>
  <section class="section">
    <div class="container" style="z-index: 1; max-width: 100%">
      <b-loading
        v-model="loading"
        :is-full-page="true"
        :can-cancel="false"
      ></b-loading>
      <div v-if="!loading" class="columns is-multiline">
        <div class="column is-1 is-offset-11">
          <b-select
            v-model="locale"
            rounded
            class="is-ghost is-white is-flex"
            style="justify-content: right"
            position="is-right"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
          </b-select>
        </div>
        <div class="column is-4 is-offset-4">
          <h2 class="title has-text-centered company-title">PremiumTesh</h2>
          <h2
            class="card-header is-fullwidth is-block p-2 is-login-subtitle"
            style="text-align: center; font-size: initial"
          >
            {{ forgot ? $t('forgotPassword') : $t('Login') }}
          </h2>
          <b-notification
            v-if="forgot"
            aria-close-label="Close notification"
            class="is-info"
          >
            <div style="text-align: center">
              <span>{{ $t('forgotTip') }}</span>
            </div>
          </b-notification>
          <ValidationObserver v-slot="{ handleSubmit }">
            <b-notification
              v-if="loginError"
              aria-close-label="Close notification"
              class="is-danger"
            >
              <div style="text-align: center">
                <span>{{ loginError }}</span>
              </div>
            </b-notification>

            <form
              v-if="!forgot"
              novalidate
              class="mt-5 fadeIn animated faster"
              @submit.prevent="handleSubmit(login)"
            >
              <div class="field is-ghost is-white">
                <label class="label">{{ $t('User') }}</label>
                <div class="control">
                  <b-input
                    v-model="email"
                    type="email"
                    expanded
                    name="user"
                    rounded
                    size="is-medium"
                  />
                </div>
              </div>
              <div class="field is-ghost is-white">
                <label class="label">{{ $t('Password') }}</label>
                <div class="control">
                  <b-input
                    v-model="password"
                    type="password"
                    expanded
                    name="password"
                    password-reveal
                    size="is-medium"
                    rounded
                  />
                </div>
              </div>
              <b-switch
                v-model="rememberMe"
                class="is-white mt-4"
                :rounded="true"
                :outlined="false"
                type="is-primary"
                size="is-medium"
                :left-label="false"
                >{{ $t('rememberMe') }}</b-switch
              >
              <div
                class="column mt-4"
                style="display: grid; justify-content: center"
              >
                <b-button
                  type="is-text"
                  class="password-forgot mb-5"
                  @click="forgot = true"
                >
                  {{ $t('forgotPassword') }}
                </b-button>

                <b-button
                  type="is-primary"
                  size="is-medium"
                  rounded
                  :loading="buttonLoading"
                  native-type="submit"
                  >{{ $t('Login') }}</b-button
                >
              </div>
            </form>
            <form
              v-else
              novalidate
              class="mt-5 fadeIn animated faster"
              @submit.prevent="handleSubmit(forgotPassword)"
            >
              <email-component
                v-model="email"
                :label="$t('Email')"
                :horizontal="false"
                size="is-medium"
                :expanded="true"
                :rounded="true"
                :placeholder="$t('placeholder', { key: $t('Email') })"
                :locale="$i18n.locale"
                class="is-ghost is-white"
              />
              <b-field position="is-right" class="mt-6">
                <b-button
                  type="is-primary"
                  size="is-medium"
                  rounded
                  :loading="buttonLoading"
                  native-type="submit"
                  class="mr-3"
                >
                  {{ $t('sendEmail') }}
                </b-button>

                <b-button
                  type="is-primary is-light"
                  size="is-medium"
                  rounded
                  :disabled="buttonLoading"
                  @click="forgot = false"
                  >{{ $t('cancelButton') }}</b-button
                >
              </b-field>
            </form>
          </ValidationObserver>
          <!-- <div class="has-text-centered" style="margin-top: 20px">
            <p>
              Don't have an account?
              <nuxt-link to="/register">Register</nuxt-link>
            </p>
          </div> -->
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { tsParticles } from 'tsparticles'
import { ValidationObserver } from 'vee-validate'
import { EmailComponent } from 'premium-tesh-ui-lib'

export default {
  name: 'Login',
  components: {
    ValidationObserver,
    EmailComponent
  },
  layout: 'login',
  data() {
    return {
      locale: 'en',
      email: '',
      password: '',
      loginError: null,
      particles: null,
      loading: true,
      buttonLoading: false,
      rememberMe: false,
      forgot: false
    }
  },
  head() {
    return {
      title: 'Login — PremiumTesh'
    }
  },
  computed: {
    resetPasswordEndpoint() {
      return '/Account/ChangePasswordForBeingForgotten'
    }
  },
  watch: {
    locale(newVal) {
      this.$i18n.locale = newVal
    },
    rememberMe(newVal) {
      if (newVal) this.$cookies.setCookie('rememberMe', true)
      else this.$cookies.deleteCookie('rememberMe')
    }
  },
  created() {
    this.locale = this.$i18n.locale || 'en'
    const cookie = this.$cookies.getCookie('rememberMe') || ''
    this.rememberMe = cookie && cookie.includes('true')
    this.loading = false
    /* tsParticles.load(@dom-id, @options); */
    tsParticles.load('tsparticles', {
      autoPlay: true,
      background: {
        color: {
          value: '#1b122d'
        },
        image: '',
        position: '',
        repeat: '',
        size: '',
        opacity: 1
      },
      // backgroundMask: {
      //   composite: 'destination-out',
      //   cover: {
      //     color: {
      //       value: '#fff'
      //     },
      //     opacity: 1
      //   },
      //   enable: false
      // },
      fullScreen: {
        enable: true,
        zIndex: 0
      },
      particles: {
        number: {
          value: 63,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: {
          value: '#1b122d'
        },
        shape: {
          type: 'circle',
          stroke: {
            width: 2,
            color: '#ffffff'
          },
          polygon: {
            nb_sides: 5
          },
          image: {
            src: 'img/github.svg',
            width: 100,
            height: 100
          }
        },
        opacity: {
          value: 0.49716301422833176,
          random: false,
          anim: {
            enable: false,
            speed: 1,
            opacity_min: 0.1,
            sync: false
          }
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: false,
            speed: 40,
            size_min: 0.1,
            sync: false
          }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: '#ffffff',
          opacity: 0.4,
          width: 1
        },
        move: {
          enable: true,
          speed: 3,
          direction: 'none',
          random: false,
          straight: false,
          out_mode: 'out',
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200
          }
        }
      },
      interactivity: {
        detect_on: 'window',
        events: {
          onhover: {
            enable: true,
            mode: 'repulse'
          },
          onclick: {
            enable: false,
            mode: 'push'
          },
          resize: true
        },
        modes: {
          grab: {
            distance: 400,
            line_linked: {
              opacity: 1
            }
          },
          bubble: {
            distance: 400,
            size: 40,
            duration: 2,
            opacity: 8,
            speed: 3
          },
          repulse: {
            distance: 90,
            duration: 0.4
          },
          push: {
            particles_nb: 4
          },
          remove: {
            particles_nb: 2
          }
        }
      },
      retina_detect: true
    })
  },
  mounted() {
    // eslint-disable-next-line nuxt/no-globals-in-created
    document.getElementById('tsparticles').style = 'display: inherit'
    this.particles = tsParticles.domItem(0)
    // play will start the animations, if the move is not enabled it won't enable it, it just updates the frame
    this.particles.start()
  },
  beforeDestroy() {
    this.particles.stop()
    document.getElementById('tsparticles').style = 'display: none'
  },
  methods: {
    login() {
      this.buttonLoading = true
      this.$auth
        .loginWith('refresh', {
          data: {
            user: this.email,
            password: this.password
          }
        })
        .then((response) => {
          this.loading = true
          this.$store.commit('defineAppUser', {
            userName: response.data.userName,
            email: response.data.email,
            fullName: response.data.fullName,
            avatar: response.data.avatar,
            roles: response.data.roles
          })
          this.$store.commit(
            'defineTokenExpiration',
            response.data.refreshTokenExpiration
          )

          // this.$router.push({
          //   path: APP_CONSTANTS.APP_HOME
          // })
        })
        .catch((err) => {
          this.loginError = err.response.data.message || err.message
        })
        .finally(() => {
          this.buttonLoading = false
        })
    },
    forgotPassword() {
      this.buttonLoading = true
      this.$axios
        .post(this.resetPasswordEndpoint, {
          user: this.email,
          clientURI: `${this.$store.state.APP_BASE_URL}/reset-password`
        })
        .then((response) => {
          // eslint-disable-next-line no-console
          console.log(response)
        })
        .catch((err) => {
          this.loginError = err.response.data.message || err.message
        })
        .finally(() => {
          this.buttonLoading = false
        })
    }
  }
}
</script>
<style lang="scss">
/* ---- tsparticles container ---- */
$primary-dark: #1b122d;

#app-login {
  footer {
    z-index: 1;
    background-color: transparent;
    color: white;
    border: none;
    margin-left: 3rem;
  }
  h2.company-title {
    font-size: 3.5rem;
    font-weight: 400;
    color: white;
  }
  h2.is-login-subtitle {
    font-size: 2rem;
    color: white;
  }
  .switch.is-white {
    color: white;
    span.check {
      border-color: white;
      &::before {
        background: white;
      }
    }
  }
  .is-ghost.is-white {
    label {
      color: white;
    }
    input {
      background-color: transparent;
      color: white;
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        box-shadow: 0 0 0px 1000px #24143f inset;
        -webkit-text-fill-color: white;
        transition: background-color 5000s ease-in-out 0s;
      }
    }
    select {
      background: transparent;
      color: white;
    }
  }
  button.password-forgot {
    &:hover {
      background-color: transparent;
      color: white;
    }
    &:focus {
      background-color: transparent;
      color: white;
    }
  }
}
</style>
<i18n>
{
  "en": {
    "Login": "Login",
    "User": "User",
    "Email": "Email",
    "Password": "Password",
    "invalidCredential": "Wrong Credentials",
    "authError": "Authentication error!",
    "rememberMe": "Remember my Login",
    "forgotPassword": "Forgot your password?",
    "sendEmail": "Send Email",
    "forgotTip": "We will send an email with confirmation data to restore your password."
  },
  "es": {
    "Login": "Iniciar sesión",
    "User": "Usuario",
    "Email": "Correo",
    "Password": "Contraseña",
    "invalidCredential": "Credenciales Incorrectas",
    "authError": "¡Error de autenticación!",
    "rememberMe": "Recordar inicio de sesión",
    "forgotPassword": "¿Olvidó su contraseña?",
    "sendEmail": "Enviar correo",
    "forgotTip": "Enviaremos un correo de confirmación con los datos necesarios para establecer una nueva contraseña."
  }
}
</i18n>
