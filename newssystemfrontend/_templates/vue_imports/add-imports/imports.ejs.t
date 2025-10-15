---
inject: true
to: "<%= file && file.includes('.vue') ? `${file}` : null %>"
after: <script>
---
<% if(locals.imports) imports.split(',').forEach((item) => { -%>
import <%- item %> from "<%- eval(item + '.source') %>"
<% }) -%>
