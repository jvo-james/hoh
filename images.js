/* House of Hair local media library. All supplied photography and video is stored in ./images. */
window.HOH_IMAGES = {
  "hero": "images/hero.webp",
  "categories": {
    "extensions": "images/bundles/brown-bodywave-bundles-packaged.webp",
    "wigs": "images/textures/bodywave-wig-detail-01.webp",
    "color": "images/color.jpg",
    "braiding": "images/braids.jpg"
  },
  "products": {
    "bodywaveUnit": "images/clients/client-dark-wave-look-03.jpg",
    "straightLook": "images/clients/client-dark-waves-red-top-01.webp",
    "blondeWig": "images/clients/client-honey-blonde-waves-01.webp",
    "cambodianLook": "images/clients/client-chestnut-waves-01.webp",
    "looseDeepWig": "images/textures/deep-wave-wig-detail-03.webp",
    "looseDeepBundles": "images/bundles/dark-bodywave-bundle-pair.webp",
    "bodywaveBundles": "images/bundles/brown-bodywave-bundles-packaged.webp",
    "straightBundles": "images/textures/straight-hair-unit-detail.webp",
    "italianCurly": "images/bundles/tight-curl-bundle-set.webp",
    "braidingHair": "images/colours/braiding-hair-shade-rack.webp"
  },
  /*
   * PRODUCT PHOTOS: edit this section whenever you want to change a product's images.
   *
   * For each product:
   *   main       = the large image shown when the product page first opens.
   *   thumbnails = the extra small images shown underneath the large image.
   *
   * The main image is automatically included as the first thumbnail.
   * Add or remove file paths inside a product's thumbnails list to change its small images.
   * Keep each product's paths inside its own block so every product has its own gallery.
   * Put new image files in the images folder, then enter their path here.
   * Example path: "images/products/my-new-photo.webp"
   */
  "productGalleries": {
    "bodywave-frontal-unit": {
      "main": "images/clients/client-dark-wave-look-03.jpg",
      "thumbnails": [
        "images/clients/client-dark-wave-look-01.webp",
        "images/clients/client-dark-wave-look-02.webp",
        "images/clients/client-dark-wave-look-04.jpg",
        "images/clients/client-dark-wave-look-05.jpg",
        "images/textures/bodywave-wig-detail-01.webp",
        "images/textures/bodywave-wig-detail-02.webp"
      ]
    },
    "straight-sew-in-look": {
      "main": "images/clients/client-dark-waves-red-top-01.webp",
      "thumbnails": [
        "images/clients/client-dark-waves-red-top-02.webp",
        "images/clients/client-dark-waves-red-top-03.webp",
        "images/clients/client-dark-waves-red-top-04.webp",
        "images/clients/client-dark-waves-red-top-05.webp",
        "images/clients/client-dark-waves-red-top-06.webp",
        "images/clients/client-dark-waves-red-top-07.webp"
      ]
    },
    "blonde-ombre-wig": {
      "main": "images/clients/client-honey-blonde-waves-01.webp",
      "thumbnails": [
        "images/clients/client-honey-blonde-waves-02.webp",
        "images/clients/client-honey-blonde-waves-03.webp",
        "images/clients/client-honey-blonde-waves-04.webp",
        "images/clients/client-honey-blonde-waves-05.webp",
        "images/video-posters/blonde-client-mirror-look.webp",
        "images/video-posters/blonde-client-look-screen-clip.webp"
      ]
    },
    "cambodian-bundles-look": {
      "main": "images/clients/client-chestnut-waves-01.webp",
      "thumbnails": [
        "images/clients/client-chestnut-waves-02.webp",
        "images/clients/client-chestnut-waves-03.webp",
        "images/video-posters/client-chestnut-waves-salon-clip.webp"
      ]
    },
    "loose-deep-wave-wig": {
      "main": "images/textures/deep-wave-wig-detail-03.webp",
      "thumbnails": [
        "images/textures/deep-wave-wig-detail-01.webp",
        "images/textures/deep-wave-wig-detail-02.webp",
        "images/video-posters/deep-wave-unit-display.webp",
        "images/video-posters/dark-loose-wave-demo-01.webp",
        "images/video-posters/dark-loose-wave-demo-02.webp"
      ]
    },
    "loose-deep-wave-bundles": {
      "main": "images/bundles/dark-bodywave-bundle-pair.webp",
      "thumbnails": [
        "images/video-posters/loose-wave-bundle-display.webp",
        "images/video-posters/loose-deep-wave-bundle-demo-01.webp",
        "images/video-posters/dark-wave-texture-closeup.webp"
      ]
    },
    "bodywave-bundles": {
      "main": "images/bundles/brown-bodywave-bundles-packaged.webp",
      "thumbnails": [
        "images/bundles/brown-bodywave-bundle-range.webp",
        "images/bundles/bodywave-bundle-detail.webp",
        "images/video-posters/bodywave-texture-display.webp"
      ]
    },
    "straight-hair-bundles": {
      "main": "images/textures/straight-hair-unit-detail.webp",
      "thumbnails": [
        "images/video-posters/straight-hair-display.webp",
        "images/video-posters/straight-hair-movement-demo.webp"
      ]
    },
    "italian-curly-bundles": {
      "main": "images/bundles/tight-curl-bundle-set.webp",
      "thumbnails": [
        "images/bundles/kinky-curly-bundle-set.webp",
        "images/textures/defined-curly-wig-detail-01.webp",
        "images/textures/defined-curl-wig-detail-02.webp",
        "images/video-posters/curly-bundle-hand-demo.webp",
        "images/video-posters/deep-curly-bundles-demo.webp",
        "images/video-posters/curly-hair-texture-demo.webp"
      ]
    },
    "human-braiding-hair": {
      "main": "images/colours/braiding-hair-shade-rack.webp",
      "thumbnails": [
        "images/braids.jpg",
        "images/video-posters/coily-curly-unit-demo.webp"
      ]
    },
    "pre-coloured-bundles": {
      "main": "images/colours/hair-colour-shade-range.webp",
      "thumbnails": [
        "images/color.jpg",
        "images/textures/auburn-bodywave-wig-detail.webp",
        "images/video-posters/auburn-bodywave-display.webp"
      ]
    }
  },
  "videos": {
    "looseDeepWaveBundles": "images/videos/loose-deep-wave-bundle-demo-01.mp4",
    "bodywaveBundles": "images/videos/bodywave-texture-display.mp4",
    "straightHairBundles": "images/videos/straight-hair-display.mp4",
    "italianCurlyBundles": "images/videos/curly-bundle-hand-demo.mp4",
    "humanBraidingHair": ""
  },
 "looks": {
    "bodywave": "images/clients/client-dark-wave-look-03.jpg",
    "bodywaveGallery": [
      "images/clients/client-dark-wave-look-03.jpg",
      "images/clients/client-dark-wave-look-02.webp",
      "images/clients/client-dark-wave-look-01.webp",
      "images/clients/client-dark-wave-look-04.jpg",
      "images/clients/client-dark-wave-look-05.jpg"
    ],
    "straight": "images/clients/client-dark-waves-red-top-01.webp",
    "straightGallery": [
      "images/clients/client-dark-waves-red-top-01.webp",
      "images/clients/client-dark-waves-red-top-02.webp",
      "images/clients/client-dark-waves-red-top-04.webp"
    ],
    "blonde": "images/clients/client-honey-blonde-waves-01.webp",
    "blondeGallery": [
      "images/clients/client-honey-blonde-waves-01.webp",
      "images/clients/client-honey-blonde-waves-02.webp",
      "images/clients/client-honey-blonde-waves-03.webp",
      "images/clients/client-honey-blonde-waves-04.webp",
      "images/clients/client-honey-blonde-waves-05.webp"
     
    ],
    "cambodian": "images/clients/client-chestnut-waves-01.webp",
    "cambodianGallery": [
      "images/clients/client-chestnut-waves-01.webp",
      "images/clients/client-chestnut-waves-02.webp",
      "images/clients/client-chestnut-waves-03.webp"
    ]
  },
  "gallery": {
    "photos": [
      {
        "source": "IMG_0228.JPEG",
        "file": "images/clients/client-chestnut-waves-01.webp",
        "category": "client",
        "title": "Chestnut waves · client look",
        "alt": "Client portrait with long chestnut-brown waves."
      },
      {
        "source": "IMG_0229.JPEG",
        "file": "images/clients/client-chestnut-waves-02.webp",
        "category": "client",
        "title": "Chestnut waves · client look",
        "alt": "Second portrait of the chestnut-brown wave finish."
      },
      {
        "source": "IMG_0230.JPEG",
        "file": "images/clients/client-chestnut-waves-03.webp",
        "category": "client",
        "title": "Chestnut waves · client look",
        "alt": "Third portrait of the chestnut-brown wave finish."
      },
      {
        "source": "IMG_0262.PNG",
        "file": "images/textures/straight-hair-unit-detail.webp",
        "category": "texture",
        "title": "Straight hair · product detail",
        "alt": "Long, smooth straight hair shown on a display form."
      },
      {
        "source": "IMG_0291.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-01.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Client portrait with long dark hair and a red top."
      },
      {
        "source": "IMG_0292.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-02.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Second portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0294.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-03.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Third portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0302.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-04.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Fourth portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0306.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-05.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Fifth portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0356.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-06.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Sixth portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0358.JPG.jpeg",
        "file": "images/clients/client-dark-waves-red-top-07.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Seventh portrait from the dark-wave client set."
      },
      {
        "source": "IMG_0773.JPG.jpeg",
        "file": "images/textures/bodywave-wig-detail-01.webp",
        "category": "texture",
        "title": "Bodywave wig · texture detail",
        "alt": "Long dark bodywave wig displayed on a mannequin."
      },
      {
        "source": "IMG_0774.JPG.jpeg",
        "file": "images/textures/defined-curly-wig-detail-01.webp",
        "category": "texture",
        "title": "Defined curls · texture detail",
        "alt": "Dark curly wig with a defined curl pattern."
      },
      {
        "source": "IMG_0775.JPG.jpeg",
        "file": "images/textures/kinky-curly-wig-detail.webp",
        "category": "texture",
        "title": "Kinky curls · texture detail",
        "alt": "Full kinky-curly texture shown on a display form."
      },
      {
        "source": "IMG_0804.JPG.jpeg",
        "file": "images/textures/deep-wave-wig-detail-01.webp",
        "category": "texture",
        "title": "Deep wave wig · texture detail",
        "alt": "Long deep-wave wig shown from the back."
      },
      {
        "source": "IMG_0807.JPG.jpeg",
        "file": "images/textures/deep-wave-wig-detail-02.webp",
        "category": "texture",
        "title": "Deep wave wig · texture detail",
        "alt": "Second deep-wave wig detail."
      },
      {
        "source": "IMG_0812.JPG.jpeg",
        "file": "images/textures/bodywave-wig-detail-02.webp",
        "category": "texture",
        "title": "Bodywave wig · texture detail",
        "alt": "Long defined bodywave wig shown on a display form."
      },
      {
        "source": "IMG_0897.JPG.jpeg",
        "file": "images/textures/coily-curly-wig-detail.webp",
        "category": "texture",
        "title": "Coily curls · texture detail",
        "alt": "Short, dense coily-curly texture on a display form."
      },
      {
        "source": "IMG_1100.JPEG",
        "file": "images/clients/client-honey-blonde-waves-01.webp",
        "category": "client",
        "title": "Honey blonde waves · client look",
        "alt": "Client portrait with long honey-blonde waves."
      },
      {
        "source": "IMG_1101.JPEG",
        "file": "images/clients/client-honey-blonde-waves-02.webp",
        "category": "client",
        "title": "Honey blonde waves · client look",
        "alt": "Close-up portrait of the honey-blonde wave finish."
      },
      {
        "source": "IMG_1102.JPEG",
        "file": "images/clients/client-honey-blonde-waves-03.webp",
        "category": "client",
        "title": "Honey blonde waves · client look",
        "alt": "Third portrait from the honey-blonde client set."
      },
      {
        "source": "IMG_1103.JPEG",
        "file": "images/clients/client-honey-blonde-waves-04.webp",
        "category": "client",
        "title": "Honey blonde waves · client look",
        "alt": "Fourth portrait from the honey-blonde client set."
      },
      {
        "source": "IMG_1104.JPEG",
        "file": "images/clients/client-honey-blonde-waves-05.webp",
        "category": "client",
        "title": "Honey blonde waves · client look",
        "alt": "Fifth portrait from the honey-blonde client set."
      },
      {
        "source": "IMG_1205.JPG.jpeg",
        "file": "images/textures/deep-wave-wig-detail-03.webp",
        "category": "texture",
        "title": "Deep wave wig · texture detail",
        "alt": "Long dark deep-wave wig displayed on a mannequin."
      },
      {
        "source": "IMG_1225.HEIC",
        "file": "images/studio/client-portrait-detail.webp",
        "category": "studio",
        "title": "Client portrait · original detail",
        "alt": "A close-cropped client portrait from the supplied studio media."
      },
      {
        "source": "IMG_1228.JPEG",
        "file": "images/clients/client-dark-wave-look-01.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Client portrait with long dark waves."
      },
      {
        "source": "IMG_1235.HEIC",
        "file": "images/studio/studio-detail.webp",
        "category": "studio",
        "title": "Studio detail",
        "alt": "A warm-toned studio detail from the supplied media set."
      },
      {
        "source": "IMG_1236.PNG",
        "file": "images/clients/client-look-collage.webp",
        "category": "client",
        "title": "Client looks · collage",
        "alt": "A supplied composite image showing two client look frames."
      },
      {
        "source": "IMG_1237.JPG.jpeg",
        "file": "images/clients/client-dark-wave-look-02.webp",
        "category": "client",
        "title": "Dark waves · client look",
        "alt": "Second portrait from the dark-wave client set."
      },
      {
        "source": "IMG_1239.JPG.jpeg",
        "file": "images/textures/defined-curl-wig-detail-02.webp",
        "category": "texture",
        "title": "Defined curls · wig detail",
        "alt": "Long defined-curly hair shown on a display form."
      },
      {
        "source": "IMG_1244.JPG.jpeg",
        "file": "images/bundles/tight-curl-bundle-set.webp",
        "category": "bundles",
        "title": "Tight curl bundles · product set",
        "alt": "A set of dark, tightly curled bundles."
      },
      {
        "source": "IMG_1245.JPG.jpeg",
        "file": "images/bundles/bodywave-bundle-detail.webp",
        "category": "bundles",
        "title": "Bodywave bundles · product detail",
        "alt": "A close product view of two dark bodywave bundles."
      },
      {
        "source": "IMG_1246.JPG.jpeg",
        "file": "images/bundles/brown-bodywave-bundles-packaged.webp",
        "category": "bundles",
        "title": "Brown bodywave bundles · packaged",
        "alt": "Packaged brown bodywave bundles shown together."
      },
      {
        "source": "IMG_1247.JPG.jpeg",
        "file": "images/colours/braiding-hair-shade-rack.webp",
        "category": "colour",
        "title": "Braiding hair · shade selection",
        "alt": "A rack of braiding-hair packs in several shades."
      },
      {
        "source": "IMG_1251.WEBP",
        "file": "images/bundles/kinky-curly-bundle-set.webp",
        "category": "bundles",
        "title": "Kinky curly bundles · product set",
        "alt": "A set of dark kinky-curly bundles."
      },
      {
        "source": "IMG_1252.WEBP",
        "file": "images/bundles/dark-bodywave-bundle-pair.webp",
        "category": "bundles",
        "title": "Dark bodywave bundles · product pair",
        "alt": "Two dark bodywave bundles photographed on a light background."
      },
      {
        "source": "IMG_1253.WEBP",
        "file": "images/colours/hair-colour-shade-range.webp",
        "category": "colour",
        "title": "Hair colour · shade range",
        "alt": "A range of bundle shades from dark tones to warm blondes."
      },
      {
        "source": "IMG_1254.WEBP",
        "file": "images/bundles/brown-bodywave-bundle-range.webp",
        "category": "bundles",
        "title": "Brown bodywave bundles · product range",
        "alt": "Packaged brown bodywave bundles shown as a product range."
      },
      {
        "source": "IMG_1274.JPG.jpeg",
        "file": "images/textures/auburn-bodywave-wig-detail.webp",
        "category": "texture",
        "title": "Auburn bodywave wig · texture detail",
        "alt": "Long auburn bodywave wig shown on a display form."
      }
    ],
    "videos": [
      {
        "source": "IMG_0232.MOV",
        "file": "images/videos/client-chestnut-waves-salon-clip.mp4",
        "poster": "images/video-posters/client-chestnut-waves-salon-clip.webp",
        "category": "client-video",
        "title": "Chestnut waves · salon clip",
        "alt": "Client salon clip featuring the chestnut-brown wave finish.",
        "duration_seconds": 6.47
      },
      {
        "source": "IMG_0259.MP4",
        "file": "images/videos/straight-hair-movement-demo.mp4",
        "poster": "images/video-posters/straight-hair-movement-demo.webp",
        "category": "texture-video",
        "title": "Straight hair · movement demo",
        "alt": "A close demonstration of long straight hair.",
        "duration_seconds": 8.47
      },
      {
        "source": "IMG_0261.MP4",
        "file": "images/videos/dark-wave-texture-closeup.mp4",
        "poster": "images/video-posters/dark-wave-texture-closeup.webp",
        "category": "texture-video",
        "title": "Dark waves · texture close-up",
        "alt": "A close-up video of dark wavy hair texture.",
        "duration_seconds": 6.48
      },
      {
        "source": "IMG_0732.MP4",
        "file": "images/videos/studio-client-moment-01.mp4",
        "poster": "images/video-posters/studio-client-moment-01.webp",
        "category": "client-video",
        "title": "Studio moment · client look",
        "alt": "A short client/studio moment from the supplied video set.",
        "duration_seconds": 17.8
      },
      {
        "source": "IMG_0733.MP4",
        "file": "images/videos/client-salon-mirror-look.mp4",
        "poster": "images/video-posters/client-salon-mirror-look.webp",
        "category": "client-video",
        "title": "Salon mirror look",
        "alt": "A client mirror look from the salon.",
        "duration_seconds": 10.1
      },
      {
        "source": "IMG_0783.MP4",
        "file": "images/videos/loose-deep-wave-bundle-demo-01.mp4",
        "poster": "images/video-posters/loose-deep-wave-bundle-demo-01.webp",
        "category": "texture-video",
        "title": "Loose deep wave · demo",
        "alt": "A demonstration of long dark loose-deep-wave hair.",
        "duration_seconds": 13.45
      },
      {
        "source": "IMG_0799.MP4",
        "file": "images/videos/curly-hair-texture-demo.mp4",
        "poster": "images/video-posters/curly-hair-texture-demo.webp",
        "category": "texture-video",
        "title": "Curly texture · demo",
        "alt": "A close demonstration of curly hair texture.",
        "duration_seconds": 9.13
      },
      {
        "source": "IMG_0803.MP4",
        "file": "images/videos/deep-wave-unit-display.mp4",
        "poster": "images/video-posters/deep-wave-unit-display.webp",
        "category": "texture-video",
        "title": "Deep wave unit · display",
        "alt": "A deep-wave unit shown on a display form.",
        "duration_seconds": 11.31
      },
      {
        "source": "IMG_0813.MP4",
        "file": "images/videos/bodywave-texture-display.mp4",
        "poster": "images/video-posters/bodywave-texture-display.webp",
        "category": "texture-video",
        "title": "Bodywave texture · display",
        "alt": "A long bodywave texture shown up close.",
        "duration_seconds": 9.01
      },
      {
        "source": "IMG_0898.MP4",
        "file": "images/videos/coily-curly-unit-demo.mp4",
        "poster": "images/video-posters/coily-curly-unit-demo.webp",
        "category": "texture-video",
        "title": "Coily curls · demo",
        "alt": "A short demonstration of a dense coily-curly unit.",
        "duration_seconds": 8.08
      },
      {
        "source": "IMG_0956.MP4",
        "file": "images/videos/blonde-client-look-screen-clip.mp4",
        "poster": "images/video-posters/blonde-client-look-screen-clip.webp",
        "category": "client-video",
        "title": "Blonde client look · clip",
        "alt": "A supplied screen-recorded clip featuring a blonde client look.",
        "duration_seconds": 6.1
      },
      {
        "source": "IMG_1043.MOV",
        "file": "images/videos/blonde-client-mirror-look.mp4",
        "poster": "images/video-posters/blonde-client-mirror-look.webp",
        "category": "client-video",
        "title": "Blonde waves · mirror look",
        "alt": "A client mirror video showing a finished blonde-wave look.",
        "duration_seconds": 43.0
      },
      {
        "source": "IMG_1203.MP4",
        "file": "images/videos/dark-loose-wave-demo-01.mp4",
        "poster": "images/video-posters/dark-loose-wave-demo-01.webp",
        "category": "texture-video",
        "title": "Dark loose waves · demo",
        "alt": "A close demonstration of dark loose-wave hair.",
        "duration_seconds": 9.27
      },
      {
        "source": "IMG_1204.MP4",
        "file": "images/videos/dark-loose-wave-demo-02.mp4",
        "poster": "images/video-posters/dark-loose-wave-demo-02.webp",
        "category": "texture-video",
        "title": "Dark loose waves · detail",
        "alt": "A second close demonstration of dark loose-wave hair.",
        "duration_seconds": 6.87
      },
      {
        "source": "IMG_1224.MOV",
        "file": "images/videos/client-dark-wave-salon-look-01.mp4",
        "poster": "images/video-posters/client-dark-wave-salon-look-01.webp",
        "category": "client-video",
        "title": "Dark waves · salon look",
        "alt": "A client salon clip with long dark waves.",
        "duration_seconds": 1.83
      },
      {
        "source": "IMG_1229.MOV",
        "file": "images/videos/client-dark-wave-salon-look-02.mp4",
        "poster": "images/video-posters/client-dark-wave-salon-look-02.webp",
        "category": "client-video",
        "title": "Dark waves · salon look",
        "alt": "A second client salon clip with long dark waves.",
        "duration_seconds": 7.83
      },
      {
        "source": "IMG_1230.MOV",
        "file": "images/videos/client-dark-wave-salon-look-03.mp4",
        "poster": "images/video-posters/client-dark-wave-salon-look-03.webp",
        "category": "client-video",
        "title": "Dark waves · salon look",
        "alt": "A third client salon clip with long dark waves.",
        "duration_seconds": 4.27
      },
      {
        "source": "IMG_1238.MP4",
        "file": "images/videos/salon-styling-moment.mp4",
        "poster": "images/video-posters/salon-styling-moment.webp",
        "category": "client-video",
        "title": "Salon styling moment",
        "alt": "A short salon styling moment.",
        "duration_seconds": 10.1
      },
      {
        "source": "IMG_1240.MP4",
        "file": "images/videos/loose-wave-bundle-display.mp4",
        "poster": "images/video-posters/loose-wave-bundle-display.webp",
        "category": "texture-video",
        "title": "Loose waves · bundle display",
        "alt": "A close-up of loose-wave hair being displayed.",
        "duration_seconds": 13.45
      },
      {
        "source": "IMG_1241.MP4",
        "file": "images/videos/straight-hair-display.mp4",
        "poster": "images/video-posters/straight-hair-display.webp",
        "category": "texture-video",
        "title": "Straight hair · display",
        "alt": "A straight-hair length demonstration.",
        "duration_seconds": 7.59
      },
      {
        "source": "IMG_1243.MP4",
        "file": "images/videos/curly-bundle-hand-demo.mp4",
        "poster": "images/video-posters/curly-bundle-hand-demo.webp",
        "category": "texture-video",
        "title": "Curly bundles · hand demo",
        "alt": "Curly bundles shown and handled in close-up.",
        "duration_seconds": 8.64
      },
      {
        "source": "IMG_1249.MP4",
        "file": "images/videos/deep-curly-bundles-demo.mp4",
        "poster": "images/video-posters/deep-curly-bundles-demo.webp",
        "category": "texture-video",
        "title": "Deep curls · bundle demo",
        "alt": "Dark curly bundles demonstrated in close-up.",
        "duration_seconds": 10.03
      },
      {
        "source": "IMG_1273.MP4",
        "file": "images/videos/auburn-bodywave-display.mp4",
        "poster": "images/video-posters/auburn-bodywave-display.webp",
        "category": "texture-video",
        "title": "Auburn bodywave · display",
        "alt": "A long auburn bodywave unit shown on a display form.",
        "duration_seconds": 11.21
      }
    ]
  }
};
