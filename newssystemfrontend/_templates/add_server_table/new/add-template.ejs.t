---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: <section
before: </section>
---
<server-table-component
    ref="table"
    data-url=""
    :locale="$i18n.locale"
    v-bind="tableDefs"
>
    <!-- Adds contents in table card header -->
    <template #header-extra-content>
    </template>
    <!-- Adds contents in table left side -->
    <template #extra-header-buttons>
    </template>
    <!-- Adds contents in table right side -->
    <template #right-extra-header-content>
    </template>
    <!-- Adds contents inside every row -->
    <template #extra-row-buttons>
    </template>
</server-table-component>