---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: 'return {'
before: '}'
---
tableDefs: {
  headers: [
    {
      text: '',
      value: '',
      fixed: true,
      sortable: false,
      class: 'pa-1 is-inline-flex',
      action: true
    }
  ],
  vrowButtons: {
    roundedButtons: true,
    outlinedButtons: true,
    size: 'is-small',
    class: 'table-buttons',
    buttons: [
      {
      show: true,
      name: 'pencil',
      type: 'is-primary',
      class: 'table-buttons',
      tooltip: {
        label: this.$t('edit'),
        type: 'is-primary',
        position: 'is-top'
      },
      action: (record) => {}
      },
      {
        show: true,
        name: 'delete',
        type: 'is-danger',
        class: 'table-buttons',
        tooltip: {
          label: this.$t('delete'),
          type: 'is-danger',
          position: 'is-top'
        },
        action: (record) => {}
      }
    ]
  },
  vbuttons: {
    roundedButtons: true,
    outlinedButtons: true,
    size: 'is-small',
    class: 'table-buttons',
    buttons: []
  },
  title: this.$t('tableTitle'),
  headerIcon: 'table',
  form: {}
},
records: [],
isLoading: false