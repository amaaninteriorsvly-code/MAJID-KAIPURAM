var APP_DATA = {
  "scenes": [
    {
      "id": "0-living-",
      "name": "LIVING ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.3512069542384033,
          "pitch": 0.3717687899634061,
          "rotation": 0,
          "target": "1-passage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-passage",
      "name": "PASSAGE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.06772075889875495,
        "pitch": 0.003759513653534441,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.12767144576230116,
          "pitch": 0.2904391033669782,
          "rotation": 0.7853981633974483,
          "target": "3-dining-"
        },
        {
          "yaw": 0.6480292228551718,
          "pitch": 1.0100936133059815,
          "rotation": 0.7853981633974483,
          "target": "2-wash-area"
        },
        {
          "yaw": 2.819326486336907,
          "pitch": 0.43182911705976856,
          "rotation": 0.7853981633974483,
          "target": "0-living-"
        },
        {
          "yaw": -2.0781733615762796,
          "pitch": 0.4160701280112242,
          "rotation": 0,
          "target": "10-prayer-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-wash-area",
      "name": "WASH AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6943757313881314,
          "pitch": 0.2870545464177958,
          "rotation": 0,
          "target": "0-living-"
        },
        {
          "yaw": -2.1506785779582938,
          "pitch": 0.34868114678271667,
          "rotation": 0,
          "target": "3-dining-"
        },
        {
          "yaw": 1.5205601773150645,
          "pitch": 0.29767332853487716,
          "rotation": 0,
          "target": "10-prayer-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-",
      "name": "DINING ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.6596202427695061,
          "pitch": 0.4774898461357644,
          "rotation": 0,
          "target": "4-kitchen"
        },
        {
          "yaw": 1.4229431079836505,
          "pitch": 0.03549514705267143,
          "rotation": 1.5707963267948966,
          "target": "5-stair-landing"
        },
        {
          "yaw": 2.2290688950160176,
          "pitch": 0.42219486603286427,
          "rotation": 6.283185307179586,
          "target": "2-wash-area"
        },
        {
          "yaw": 2.7954518672271433,
          "pitch": 0.2638025342671675,
          "rotation": 0.7853981633974483,
          "target": "10-prayer-room"
        },
        {
          "yaw": 2.3444272988719534,
          "pitch": 0.24476967838084995,
          "rotation": 0,
          "target": "0-living-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.214727044392058,
          "pitch": 0.46112583578414856,
          "rotation": 5.497787143782138,
          "target": "3-dining-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-stair-landing",
      "name": "STAIR LANDING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.5325721521441604,
          "pitch": 0.5660056324097074,
          "rotation": 1.5707963267948966,
          "target": "3-dining-"
        },
        {
          "yaw": -0.40293560956000896,
          "pitch": -0.17491652086593845,
          "rotation": 0,
          "target": "6-study-area-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-study-area-",
      "name": "STUDY AREA ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.3378991759033614,
          "pitch": 0.3692162004327173,
          "rotation": 0,
          "target": "7-upper-living"
        },
        {
          "yaw": 2.9674803757018493,
          "pitch": 0.6293092471833202,
          "rotation": 5.497787143782138,
          "target": "5-stair-landing"
        },
        {
          "yaw": -2.411099531130427,
          "pitch": 0.5594360243981438,
          "rotation": 0.7853981633974483,
          "target": "9-ironing-arae"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-upper-living",
      "name": "UPPER LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.30545420270878765,
          "pitch": 0.3323912775914657,
          "rotation": 1.5707963267948966,
          "target": "8-upper-living-2"
        },
        {
          "yaw": -2.8572514553786945,
          "pitch": 0.5018365994923482,
          "rotation": 1.5707963267948966,
          "target": "6-study-area-"
        },
        {
          "yaw": 2.654975504525673,
          "pitch": 0.27357999147018575,
          "rotation": 0,
          "target": "9-ironing-arae"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-upper-living-2",
      "name": "UPPER LIVING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.8874321258842404,
        "pitch": -0.0018797568267672204,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6702374157827204,
          "pitch": 0.20370435360694472,
          "rotation": 1.5707963267948966,
          "target": "6-study-area-"
        },
        {
          "yaw": 0.37334420769326115,
          "pitch": 0.1561644609496824,
          "rotation": 0,
          "target": "9-ironing-arae"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-ironing-arae",
      "name": "IRONING ARAE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.6940253974180486,
          "pitch": 0.4663958377481823,
          "rotation": 0,
          "target": "6-study-area-"
        },
        {
          "yaw": -2.6511393129748697,
          "pitch": 0.2915762831460533,
          "rotation": 0,
          "target": "7-upper-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-prayer-room",
      "name": "PRAYER ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.1355986572703376,
        "pitch": -0.0018797568267672204,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.268026961155961,
          "pitch": 0.8353467935793386,
          "rotation": 0,
          "target": "1-passage"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "MAJID KAIPURAM",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
