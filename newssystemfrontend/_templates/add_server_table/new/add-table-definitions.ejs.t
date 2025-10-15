---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: 'return {'
before: '}'
---
tableDefs: {
    vtable: {
        headers: [
         {
            text: '',
            value: '',
            fixed: true,
            sortable: false,
            class: 'pa-1 is-inline-flex',
            action: true
         }
        ]
    },
    vicon: {
        roundedButtons: true,
        size: 'is-small',
        class: 'table-buttons',
        edit: {
            show: true,
            name: 'pencil',
            type: 'is-primary',
            class: 'table-buttons',
            tooltip: {
              label: this.$t('edit'),
              type: 'is-primary',
              position: 'is-top'
            }
        },
        delete: {
          show: true,
          name: 'delete',
          type: 'is-danger',
          class: 'table-buttons',
          tooltip: {
            label: this.$t('delete'),
            type: 'is-danger',
            position: 'is-top'
          }
        }
    },
    vbuttons: {
      roundedButtons: true,
      outlinedButtons: true,
      size: 'is-small',
      class: 'table-buttons',
      buttons: []
    },
    title: this.$t('tableTitle'),
    modalTitle: this.$t('modalTitle'),
    editModalTitle: this.$t('editModalTitle'),
    headerIcon: 'table',
    form: {}
},