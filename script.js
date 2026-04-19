const html = document.getElementById("html");
const css = document.getElementById("css");
const js = document.getElementById("js");
const runBtn = document.getElementById("runBtn");
const output = document.getElementById("output");

function runCode() {
  output.srcdoc = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${css.value}</style>
    </head>
    <body>
      ${html.value}
      <script>${js.value}<\/script>
    </body>
    </html>
  `;
}

runBtn.addEventListener("click", runCode);