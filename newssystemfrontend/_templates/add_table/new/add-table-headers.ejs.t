---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: 'headers:'
---
<% if(locals.headers) { -%>
<% const h = [... headers] -%>
<% h.forEach((p) => { -%>
{
  text: <%- p %>,
  value: '',
  sortable: false
},
<% }) } -%>