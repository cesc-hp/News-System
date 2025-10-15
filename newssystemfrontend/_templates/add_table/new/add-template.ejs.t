---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: <section
before: </section>
---
<table-component
    ref="table"
    :locale="$i18n.locale"
    :title="tableDefs.title"
    :header-icon="tableDefs.headerIcon"
    :headers="tableDefs.headers"
    :records="records"
    :is-loading="isLoading"
>
    <!-- Adds contents in table card header -->
    <template #header-extra-content>
    </template>
    <!-- Adds contents in table left side -->
    <template #header-buttons>
    </template>
    <!-- Adds contents in table right side -->
    <template #right-header-content>
        <b-tooltip
            v-for="(button, key) in tableDefs.vbuttons.buttons"
            :key="key"
            :type="button.tooltip.type"
            :label="button.tooltip.label"
            :position="button.tooltip.position"
        >
             <b-button
                v-bind="button.props"
                :class="tableDefs.vbuttons.class"
                :rounded="tableDefs.vbuttons.roundedButtons"
                :outlined="tableDefs.vbuttons.outlinedButtons"
                :icon-left="button.icon"
                :type="button.type"
                :size="tableDefs.vbuttons.size"
                @click="button.action(record)"
            ></b-button>
        </b-tooltip>
    </template>
    <!-- Adds contents inside every row -->
    <template #row-buttons="record">
        <div class="columns is-gapless is-mobile">
            <div
              v-for="(button, key) in tableDefs.vrowButtons.buttons"
              :key="key"
              class="column"
            >
              <b-tooltip
                :type="button.tooltip.type"
                :label="button.tooltip.label"
                :position="button.tooltip.position"
              >
                <b-button
                  v-bind="button.props"
                  :class="tableDefs.vrowButtons.class"
                  :rounded="tableDefs.vrowButtons.roundedButtons"
                  :outlined="tableDefs.vrowButtons.outlinedButtons"
                  :icon-left="button.icon"
                  :type="button.type"
                  :size="tableDefs.vrowButtons.size"
                  @click="button.action(record)"
                ></b-button>
              </b-tooltip>
            </div>
        </div>
    </template>
</table-component>