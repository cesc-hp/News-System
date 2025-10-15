---
inject: true
to: "<%= file.includes('.vue') ? `${file}` : null %>"
after: <script>
---
import { <% if(locals.imports) imports.split(',').forEach((item, i) => { %> <%- item %> , <% }) -%> } from "<%- library %>"
