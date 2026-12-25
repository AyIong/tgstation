#ifdef TGS
/datum/asset/simple/namespaced/fontawesome
	assets = list("FontAwesome.woff2" = 'tgui/public/fonts/FontAwesome.woff2')
	parents = list("FontAwesome.css" = 'tgui/public/fonts/FontAwesome.css')

#else
/datum/asset/simple/namespaced/fontawesome
	assets = list("FontAwesome.woff2" = file("tgui/public/fonts/FontAwesome.woff2"))
	parents = list("FontAwesome.css" = file("tgui/public/fonts/FontAwesome.css"))

#endif
