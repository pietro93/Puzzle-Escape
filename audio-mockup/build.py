"""Builds index.html (opens straight from disk) from page.html + data.js."""
import os

here = os.path.dirname(os.path.abspath(__file__))
page = open(os.path.join(here, "page.html"), encoding="utf-8").read()
data = open(os.path.join(here, "data.js"), encoding="utf-8").read()
assert "/*__DATA__*/" in page
body = page.replace("/*__DATA__*/", data)
head = (
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    "<style>body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>\n"
    "</head>\n<body>\n"
)
open(os.path.join(here, "index.html"), "w", encoding="utf-8").write(head + body + "\n</body>\n</html>\n")
open(os.path.join(here, "_artifact.html"), "w", encoding="utf-8").write(body)
script = body[body.index("<script>") + 8 : body.rindex("</script>")]
open(os.path.join(here, "_check.js"), "w", encoding="utf-8").write(script)
