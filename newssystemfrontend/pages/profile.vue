<template>
  <div>
    <!-- <title-bar :title-stack="titleStack" /> -->
    <section class="section is-main-section">
      <tiles>
        <dynamic-form
          :is-in-modal="false"
          card-icon="account-circle"
          :card-title="$t('editProfile')"
          :prevent-submit="true"
          :locale="$i18n.locale"
          :vbtn="vbtn"
          :form="userDefs.form"
          @onSubmit="dataReadonly = false"
        ></dynamic-form>
        <card-component
          :is-in-modal="false"
          :title="$t('Profile')"
          icon="account"
          class="no-footer profile-card"
          style="width: 100%; height: 100%"
        >
          <template #header-extra-content>
            <b-button
              type="is-ghost button-only-icon"
              rounded
              class="mr-4 m-1"
              @click="changePassword"
            >
              <b-icon icon="key-chain" custom-size="mdi-24px"></b-icon>
            </b-button>
          </template>
          <b-image
            :src="currentUserAvatar"
            alt="Profile Avatar"
            :rounded="true"
            class="column is-4 is-offset-4 is-aligned-center"
          ></b-image>

          <b-field expanded :label="$t('personNames')">
            <b-input
              v-model="currentUserName"
              name="name"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr />
          <b-field
            v-if="currentUser.lastName"
            expanded
            :label="$t('lastNames')"
          >
            <b-input
              v-model="currentUser.lastName"
              name="lastname"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.lastName" />
          <b-field
            v-if="currentUser.identityNumber"
            expanded
            :label="$t('identityNumber')"
          >
            <b-input
              v-model="currentUser.identityNumber"
              name="identityNumber"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.identityNumber" />
          <b-field
            v-if="currentUser.phoneNumber"
            expanded
            :label="$t('phoneNumber')"
          >
            <b-input
              v-model="currentUser.phoneNumber"
              name="phoneNumber"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.phoneNumber" />
          <b-field v-if="currentUser.address" expanded :label="$t('address')">
            <b-input
              v-model="currentUser.address"
              name="address"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.address" />
          <b-field v-if="currentUser.userName" expanded :label="$t('userName')">
            <b-input
              v-model="currentUser.userName"
              name="userName"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.userName" />
          <b-field v-if="currentUser.email" expanded :label="$t('email')">
            <b-input
              v-model="currentUser.email"
              name="email"
              type="email"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.email" />
        </card-component>
      </tiles>
      <!-- <password-update-form /> -->
    </section>
  </div>
</template>

<script>
import {
  TextComponent,
  TagListComponent,
  UserAvatar,
  EmailComponent,
  DynamicForm,
  ChangePasswordForm
} from 'premium-tesh-ui-lib'

const idRule = /^[A-Za-z0-9]{8,20}$/

const phoneRule =
  /^(\(\+?\d{2,3}\)[*|\s|\-|.]?(([\d][*|\s|\-|.]?){6})(([\d][\s|\-|.]?){2})?|(\+?[\d][\s|\-|.]?){8}(([\d][\s|\-|.]?){2}(([\d][\s|\-|.]?){2})?)?)$/

export default {
  name: 'Profile',
  // middleware: 'auth',
  components: {
    DynamicForm
  },
  data() {
    return {
      dataReadonly: true,
      userDefs: {
        form: {
          avatar: {
            type: UserAvatar,
            default: this.$store.state.userAvatar,
            'field-wrapper': {
              class: 'is-4 is-offset-4 is-aligned-center',
              style: 'display: inline-grid'
            },
            'field-input': {
              label: this.$t('avatar'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('avatar').toLowerCase()
              }),
              isRequired: false,
              horizontal: false,
              expanded: true
            },
            readonly: true
          },
          name: {
            type: TextComponent,
            default: this.$store.state.user && this.$store.state.user.userName,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('personNames'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('personNames').toLowerCase()
              })
            }
          },
          lastName: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('lastNames'),
              placeholder: this.$t('lastNamesPlaceholder'),
              isRequired: false
            }
          },
          identityNumber: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('identityNumber'),
              controls: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('identityNumber')
              }),
              customRule: idRule,
              isRequired: false
            }
          },
          phone: {
            type: TagListComponent,
            default: [],
            render: (v) => (v ? v.split(',') : v),
            save: (v) => v && v.join(','),
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('phoneNumber'),
              placeholder: this.$t('placeholder', {
                key: this.$t('phoneNumber').toLowerCase()
              }),
              customRule: phoneRule,
              isRequired: false
            }
          },
          address: {
            type: TextComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('address'),
              placeholder: this.$t('placeholder', {
                key: this.$t('address').toLowerCase()
              }),
              expanded: true,
              isRequired: false
            }
          },
          email: {
            type: EmailComponent,
            default: this.$store.state.userEmail,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('email'),
              placeholder: this.$t('placeholder', {
                key: this.$t('email').toLowerCase()
              }),
              expanded: true,
              isRequired: false
            }
          }
        }
      },
      showChangePasswordModal: false,
      userId: undefined,
      vbtn: {
        close: {
          icon: 'close',
          label: this.$t('cancelLabel'),
          props: {},
          show: false
        }
      },
      users: []
    }
  },
  head() {
    return {
      title: 'Profile — PremiumTesh'
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Profile']
    },
    currentUser() {
      return this.$auth.$state.user
    },
    currentUserName() {
      return (
        this.currentUser.name ||
        this.currentUser.fullName ||
        this.currentUser.userName ||
        ''
      )
    },
    currentUserAvatar() {
      return (
        this.currentUser.avatar ||
        this.currentUser.avatarstr ||
        this.currentUser.picture ||
        this.currentUser.picturestr ||
        `https://avatars.dicebear.com/v2/human/${this.currentUserName}.svg?options[mood][]=happy`
      )
    }
  },
  mounted() {
    Object.keys(this.userDefs.form).forEach((key) => {
      this.userDefs.form[key].value = this.currentUser[key] || null
      if (key === 'name')
        this.userDefs.form[key].value =
          this.currentUser[key] ||
          this.currentUser.fullName ||
          this.currentUser.userName ||
          ''
    })
  },
  methods: {
    changePassword() {
      this.$buefy.modal.open({
        parent: this,
        component: ChangePasswordForm,
        props: {
          isInModal: true,
          locale: this.$i18n.locale,
          title: this.$t('changePassword')
        },
        events: {
          save: (values) => {
            console.log(values)
          }
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    }
  }
}
</script>
<style lang="scss">
div.profile-card {
  div.card {
    height: 100%;
  }
  hr:last-of-type {
    display: none;
  }
}
</style>
<i18n>
{
  "en": {
    "personNames": "Name",
    "lastNames": "Last Name",
    "lastNamesPlaceholder": "Put your last name here...",
    "phoneNumber": "Phone number",
    "email": "Email",
    "userName": "User Name",
    "identityNumber": "ID",
    "address": "Address",
    "picture": "Picture",
    "avatar": "Avatar",
    "field": "Field",
    "value": "Value",
    "productionRoles": "Production Roles",
    "editProfile": "Edit Profile",
    "deletePerson": "Delete Profile",
    "cancelLabel": "Cancel",
    "changePassword": "Change Password"
  },
  "es": {
    "personNames": "Nombre(s)",
    "lastNames": "Apellidos",
    "lastNamesPlaceholder": "Introduzca sus apellidos...",
    "phoneNumber": "Número teléfono",
    "email": "Correo",
    "userName": "Nombre Usuario",
    "identityNumber": "CI",
    "address": "Dirección",
    "picture": "Foto",
    "avatar": "Avatar",
    "field": "Campo",
    "value": "Valor",
    "productionRoles": "Roles de Producción",
    "editProfile": "Editar Perfil",
    "deletePerson": "Eliminar Perfil",
    "cancelLabel": "Cancelar",
    "changePassword": "Cambiar Contraseña"
  }
}
</i18n>
