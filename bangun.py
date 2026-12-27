"""Ngerakit index.html dari otak/ui.html. Jalanin: python bangun.py"""
u = open("otak/ui.html").read()
open("index.html", "w").write('''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>Neutral</title>
<meta name="description" content="Neutral, AI temen ngobrol yang bisa ngobrol langsung, cek cuaca, kurs, peta, dan bikin grafik.">
<meta name="theme-color" content="#0C0A18">
<link rel="icon" href="aset/ikon.png">
<script src="aset/qrcode.js"></script>
<script src="aset/otak-web.js"></script>
</head>
<body>
''' + u + '''<style>
html,body{margin:0;height:100%;background:#07060F}
#nx{height:100dvh;border-radius:0}
.log{padding-inline:max(20px,calc((100% - 760px)/2))}#bk,#bar{padding-inline:max(12px,calc((100% - 784px)/2))}
.tidur #plus,.tidur #mod,.tidur label:has(#gaya){display:none!important}
</style>
</body>
</html>
''')
