import { saveAs } from 'file-saver'

export default {
  methods: {
    async downloadRecord(dataUrl, id, filename) {
      const jsonContent = await this.getRecordContent(dataUrl, id)
      const blob = new Blob([jsonContent], {
        type: 'text/plain;charset=utf-8'
      })
      saveAs(blob, filename)
    },
    async getRecordContent(dataUrl, id) {
      let jsonContent
      try {
        const { data } = await this.$axios.get(`${dataUrl}/${id}`)
        jsonContent = data.json
      } catch (e) {
        jsonContent = {}
      }
      return jsonContent
    }
  }
}
