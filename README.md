# Telegram Quotes API

> Auto-generated from `src/openapi.ts`. Do not edit manually.
> Regenerate with `npm run docs`.

Renders Telegram-style messages (JSON) into quote images via @vercel/og.

Schema version: `0.1.0`.

## Endpoints

- `GET /health` - Liveness probe
- `POST /render` - Render messages into a quote image
- `GET /docs` - Swagger UI
- `GET /openapi.json` - raw OpenAPI

## Message Gallery

Preview images are generated from `src/scripts/examples.ts` by `npm run docs`.

### Text with markdown

<img src="docs/img/text.png" width="360" alt="Text with markdown">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Hello! This is **bold**, *italic*, `code`, ~~strikethrough~~ and ||spoiler||."
    }
  ]
}
```

</details>

### HTML parse mode

<img src="docs/img/html.png" width="360" alt="HTML parse mode">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "parseMode": "html",
  "messages": [
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "text": "HTML: <b>bold</b>, <i>italic</i>, <u>underline</u>, <code>code</code>, <a href=\"https://t.me\">link</a>."
    }
  ]
}
```

</details>

### Code block

<img src="docs/img/code-block.png" width="360" alt="Code block">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Example:\n```ts\nconst answer: number = 42;\nfunction greet(name: string) {\n  return `Hi, ${name}`;\n}\n```"
    }
  ]
}
```

</details>

### Blockquote

<img src="docs/img/blockquote.png" width="360" alt="Blockquote">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "parseMode": "html",
  "messages": [
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "text": "Before quote\n<blockquote>Quoted text with <b>bold</b> and a second line.</blockquote>\nAfter quote"
    }
  ]
}
```

</details>

### Custom emoji entity

<img src="docs/img/custom-emoji.png" width="360" alt="Custom emoji entity">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Premium * emoji",
      "entities": [
        {
          "type": "custom_emoji",
          "offset": 8,
          "length": 1,
          "customEmojiId": "1",
          "emojiUrl": "<image>"
        }
      ]
    }
  ]
}
```

</details>

### Unicode emoji

<img src="docs/img/unicode-emoji.png" width="360" alt="Unicode emoji">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Regular emoji render without emojiUrl: 😄 🚀 ❤️ 🎯"
    }
  ]
}
```

</details>

### Inline keyboard buttons

<img src="docs/img/inline-buttons.png" width="360" alt="Inline keyboard buttons">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 2,
        "name": "Release Bot",
        "color": 1
      },
      "text": "Choose an action:",
      "buttons": [
        [
          {
            "text": "Open site",
            "type": "url",
            "url": "https://t.me",
            "style": {
              "type": "primary"
            }
          },
          {
            "text": "Premium preview",
            "type": "web_app",
            "style": {
              "iconUrl": "<image>"
            }
          }
        ],
        [
          {
            "text": "Approve",
            "type": "suggestedMessage",
            "buttonType": "approve",
            "style": {
              "type": "success"
            }
          },
          {
            "text": "Request changes",
            "type": "suggestedMessage",
            "buttonType": "suggestChanges",
            "style": {
              "type": "destructive"
            }
          }
        ]
      ]
    }
  ]
}
```

</details>

### Equal-width button grid

<img src="docs/img/button-grid.png" width="360" alt="Equal-width button grid">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 2,
        "name": "Release Bot",
        "color": 1
      },
      "text": "Rows split by column count, not by label length.",
      "buttons": [
        [
          {
            "text": "Short",
            "type": "callback"
          },
          {
            "text": "Very very long button label",
            "type": "callback"
          }
        ],
        [
          {
            "text": "One",
            "type": "callback"
          },
          {
            "text": "Two",
            "type": "callback"
          },
          {
            "text": "Three long label",
            "type": "callback"
          }
        ]
      ]
    }
  ]
}
```

</details>

### Conversation grouping

<img src="docs/img/conversation.png" width="360" alt="Conversation grouping">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "text": "First message in a group."
    },
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "text": "Second message from the same sender."
    },
    {
      "from": {
        "id": 3,
        "name": "Alice",
        "color": 3
      },
      "avatar": true,
      "date": 1781678460,
      "replyMessage": {
        "name": "Vsevolod O.",
        "text": "First message in a group."
      },
      "text": "Reply from another person."
    }
  ]
}
```

</details>

### Forwarded, via bot and edited

<img src="docs/img/forwarded-via-edited.png" width="360" alt="Forwarded, via bot and edited">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "forwardedFrom": {
        "type": "channel",
        "name": "Digest",
        "username": "digest"
      },
      "viaBot": "gif",
      "edited": true,
      "text": "Forwarded message sent via an inline bot."
    }
  ]
}
```

</details>

### Single photo

<img src="docs/img/photo.png" width="360" alt="Single photo">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "photo",
        "width": 640,
        "height": 360,
        "sizes": [
          {
            "url": "<image>",
            "width": 640,
            "height": 360
          }
        ]
      }
    }
  ]
}
```

</details>

### Photo with caption

<img src="docs/img/photo-caption.png" width="360" alt="Photo with caption">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "photo",
        "width": 640,
        "height": 360,
        "sizes": [
          {
            "url": "<image>",
            "width": 640,
            "height": 360
          }
        ]
      },
      "text": "Photo caption with **markdown**."
    }
  ]
}
```

</details>

### Photo album: 3 items

<img src="docs/img/album-3.png" width="360" alt="Photo album: 3 items">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "album",
        "items": [
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          },
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          },
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          }
        ]
      },
      "text": "Album caption."
    }
  ]
}
```

</details>

### Photo album without caption (overlay time)

<img src="docs/img/album-no-caption.png" width="360" alt="Photo album without caption (overlay time)">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "album",
        "items": [
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          },
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          },
          {
            "type": "photo",
            "width": 480,
            "height": 480,
            "sizes": [
              {
                "url": "<image>",
                "width": 480,
                "height": 480
              }
            ]
          }
        ]
      }
    }
  ]
}
```

</details>

### Photo album: 6 wide items

<img src="docs/img/album-6.png" width="360" alt="Photo album: 6 wide items">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "album",
        "items": [
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          }
        ]
      },
      "text": "Six wide photos use a 1 / 2 / 3 layout."
    }
  ]
}
```

</details>

### Mixed media album

<img src="docs/img/album-mixed.png" width="360" alt="Mixed media album">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "album",
        "items": [
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "video",
            "width": 640,
            "height": 360,
            "file": {
              "url": ""
            },
            "thumbnail": {
              "url": "<image>",
              "width": 640,
              "height": 360
            },
            "durationSec": 83
          },
          {
            "type": "animation",
            "width": 480,
            "height": 360,
            "file": {
              "url": ""
            },
            "thumbnail": {
              "url": "<image>",
              "width": 480,
              "height": 360
            },
            "durationSec": 5
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          }
        ]
      },
      "text": "Mixed album with photo, video and GIF."
    }
  ]
}
```

</details>

### Paid media

<img src="docs/img/paid-media.png" width="360" alt="Paid media">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "paid_media",
        "stars": 125,
        "mediaCount": 4,
        "items": [
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "video",
            "width": 640,
            "height": 360,
            "file": {
              "url": ""
            },
            "thumbnail": {
              "url": "<image>",
              "width": 640,
              "height": 360
            },
            "durationSec": 41
          },
          {
            "type": "photo",
            "width": 640,
            "height": 360,
            "sizes": [
              {
                "url": "<image>",
                "width": 640,
                "height": 360
              }
            ]
          },
          {
            "type": "animation",
            "width": 480,
            "height": 360,
            "file": {
              "url": ""
            },
            "thumbnail": {
              "url": "<image>",
              "width": 480,
              "height": 360
            },
            "durationSec": 5
          }
        ]
      },
      "text": "Subscriber-only media pack."
    }
  ]
}
```

</details>

### Video

<img src="docs/img/video.png" width="360" alt="Video">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "video",
        "width": 640,
        "height": 360,
        "file": {
          "url": ""
        },
        "thumbnail": {
          "url": "<image>",
          "width": 640,
          "height": 360
        },
        "durationSec": 83
      }
    }
  ]
}
```

</details>

### Animation / GIF

<img src="docs/img/animation.png" width="360" alt="Animation / GIF">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "animation",
        "width": 480,
        "height": 360,
        "file": {
          "url": ""
        },
        "thumbnail": {
          "url": "<image>",
          "width": 480,
          "height": 360
        },
        "durationSec": 5
      }
    }
  ]
}
```

</details>

### Video note

<img src="docs/img/video-note.png" width="360" alt="Video note">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "video_note",
        "length": 190,
        "durationSec": 12,
        "file": {
          "url": ""
        },
        "thumbnail": {
          "url": "<image>",
          "width": 480,
          "height": 480
        }
      }
    }
  ]
}
```

</details>

### Sticker

<img src="docs/img/sticker.png" width="360" alt="Sticker">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "sticker",
        "format": "static",
        "width": 512,
        "height": 512,
        "file": {
          "url": "<image>"
        }
      }
    }
  ]
}
```

</details>

### Document

<img src="docs/img/document.png" width="360" alt="Document">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "document",
        "fileName": "storybook-report.zip",
        "file": {
          "url": "",
          "size": 8420000
        }
      }
    }
  ]
}
```

</details>

### Document with thumbnail

<img src="docs/img/document-thumbnail.png" width="360" alt="Document with thumbnail">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "document",
        "fileName": "image-document.jpg",
        "mimeType": "image/jpeg",
        "file": {
          "url": "",
          "size": 2400000
        },
        "thumbnail": {
          "url": "<image>",
          "width": 120,
          "height": 120
        }
      }
    }
  ]
}
```

</details>

### Multiple files as grouped messages

<img src="docs/img/multiple-files.png" width="360" alt="Multiple files as grouped messages">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "media": {
        "type": "document",
        "fileName": "design-spec.pdf",
        "file": {
          "url": "",
          "size": 1240000
        }
      }
    },
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "media": {
        "type": "document",
        "fileName": "screenshots.zip",
        "file": {
          "url": "",
          "size": 8420000
        }
      }
    },
    {
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "avatar": true,
      "date": 1781678460,
      "media": {
        "type": "document",
        "fileName": "notes.txt",
        "file": {
          "url": "",
          "size": 14200
        }
      }
    }
  ]
}
```

</details>

### Voice message

<img src="docs/img/voice.png" width="360" alt="Voice message">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "voice",
        "durationSec": 7,
        "waveform": [
          2,
          6,
          12,
          22,
          10,
          8,
          18,
          30,
          14,
          7
        ]
      }
    }
  ]
}
```

</details>

### Audio

<img src="docs/img/audio.png" width="360" alt="Audio">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "audio",
        "durationSec": 215,
        "title": "Bohemian Rhapsody",
        "performer": "Queen",
        "cover": {
          "url": "<image>",
          "width": 32,
          "height": 32
        }
      }
    }
  ]
}
```

</details>

### Link preview

<img src="docs/img/link-preview.png" width="360" alt="Link preview">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "https://telegram.org/blog",
      "webPage": {
        "url": "https://telegram.org/blog",
        "siteName": "Telegram",
        "title": "Telegram Blog",
        "description": "Recent product updates and platform news from Telegram.",
        "photo": {
          "url": "<image>",
          "width": 640,
          "height": 360
        }
      }
    }
  ]
}
```

</details>

### Link preview with audio

<img src="docs/img/link-preview-audio.png" width="360" alt="Link preview with audio">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Audio link preview:",
      "webPage": {
        "url": "https://music.example/track",
        "siteName": "Music Example",
        "title": "Evening Theme",
        "audio": {
          "type": "audio",
          "durationSec": 194,
          "title": "Evening Theme",
          "performer": "Telegram Band",
          "cover": {
            "url": "<image>",
            "width": 32,
            "height": 32
          }
        }
      }
    }
  ]
}
```

</details>

### Image link as photo

<img src="docs/img/link-preview-image.png" width="360" alt="Image link as photo">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "https://images.example/photo.jpg",
      "webPage": {
        "url": "https://images.example/photo.jpg",
        "photo": {
          "url": "<image>",
          "width": 640,
          "height": 360
        }
      }
    }
  ]
}
```

</details>

### Poll

<img src="docs/img/poll.png" width="360" alt="Poll">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "poll",
        "question": "Which layout should we ship?",
        "pollType": "regular",
        "anonymous": true,
        "multipleAnswers": true,
        "totalVoters": 20,
        "options": [
          {
            "text": "Telegram-like",
            "voterPercent": 60,
            "voters": 12
          },
          {
            "text": "Compact",
            "voterPercent": 25,
            "voters": 5
          },
          {
            "text": "Experimental",
            "voterPercent": 15,
            "voters": 3
          }
        ]
      }
    }
  ]
}
```

</details>

### Todo list

<img src="docs/img/todo.png" width="360" alt="Todo list">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "todo",
        "title": "Release checklist",
        "othersCanComplete": true,
        "items": [
          {
            "id": 1,
            "title": "Port message components",
            "completed": true,
            "completedByName": "Vsevolod O."
          },
          {
            "id": 2,
            "title": "Check media layouts",
            "completed": true,
            "completedByName": "Alice"
          },
          {
            "id": 3,
            "title": "Update OpenAPI and README"
          },
          {
            "id": 4,
            "title": "Run Storybook build"
          }
        ]
      }
    }
  ]
}
```

</details>

### Location / venue preview

<img src="docs/img/location.png" width="360" alt="Location / venue preview">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "media": {
        "type": "location",
        "latitude": 55.75,
        "longitude": 37.62,
        "preview": {
          "url": "<image>",
          "width": 640,
          "height": 360
        }
      }
    }
  ]
}
```

</details>

### Reply with media thumbnail

<img src="docs/img/reply-media.png" width="360" alt="Reply with media thumbnail">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "replyMessage": {
        "name": "Alice",
        "mediaType": "photo",
        "thumbnailUrl": "<image>"
      },
      "text": "Reply to a photo."
    }
  ]
}
```

</details>

### Reactions

<img src="docs/img/reactions.png" width="360" alt="Reactions">

<details><summary>JSON</summary>

```json
{
  "theme": "dark",
  "backgroundColor": "#0e1621",
  "scale": 2,
  "messages": [
    {
      "avatar": true,
      "date": 1781678460,
      "from": {
        "id": 1,
        "name": "Vsevolod O.",
        "color": 5
      },
      "text": "Message with reactions.",
      "reactions": [
        {
          "kind": "emoji",
          "emojiUrl": "<image>",
          "count": 12
        },
        {
          "kind": "custom_emoji",
          "customEmojiId": "1",
          "emojiUrl": "<image>",
          "count": 3
        }
      ]
    }
  ]
}
```

</details>

## Schema

The `Required` column marks required properties. Optional properties are marked with `-`.

### QuoteRequest

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | `"quote"` \| `"single"` | - |  (default `"quote"`) |
| `format` | `"png"` \| `"webp"` \| `"svg"` | - |  (default `"png"`) |
| `theme` | `"light"` \| `"dark"` | - |  (default `"dark"`) |
| `parseMode` | `"markdown"` \| `"html"` \| `"none"` | - |  (default `"markdown"`) |
| `backgroundColor` | string | - | Color: hex ("#1b1429"), rgb/rgba, Telegram name-color index, or "transparent". |
| `width` | integer | - |  |
| `height` | integer | - |  |
| `scale` | number | - |  |
| `padding` | integer | - |  |
| `emojiBrand` | `"apple"` \| `"google"` \| `"twitter"` \| `"telegram"` \| `"blob"` \| `"noto"` \| `"openmoji"` | - |  |
| `hideAvatars` | boolean | - |  |
| `showTimestamps` | boolean | - |  |
| `messages` | [QuoteMessage](#quotemessage)[] | yes |  |

### QuoteMessage

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | - |  |
| `from` | [MessageSender](#messagesender) | yes |  |
| `avatar` | boolean | - |  |
| `showAuthor` | boolean | - |  (default `true`) |
| `text` | string | - |  |
| `entities` | [MessageEntity](#messageentity)[] | - |  |
| `media` | [MessageMedia](#messagemedia) | - |  |
| `replyMessage` | [ReplyMessage](#replymessage) | - |  |
| `replyQuote` | object | - |  |
| `forwardedFrom` | [ForwardOrigin](#forwardorigin) | - |  |
| `viaBot` | string | - |  |
| `date` | integer | - | Unix time, seconds. |
| `edited` | boolean | - |  |
| `reactions` | [Reaction](#reaction)[] | - |  |
| `webPage` | [WebPagePreview](#webpagepreview) | - |  |
| `buttons` | [InlineButton](#inlinebutton)[][] | - | Inline keyboard: rows of buttons. |
| `color` | string | - | Color: hex ("#1b1429"), rgb/rgba, Telegram name-color index, or "transparent". |

### MessageSender

Message author. Pass id+name directly, or pass username only and /render will try to resolve display name and avatar from the public t.me page.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | - | Used to pick the accent color and group messages. Optional when username is provided. |
| `name` | string | - | "First Last" or channel/group title. Optional when username is provided. |
| `kind` | `"user"` \| `"bot"` \| `"channel"` \| `"group"` \| `"anonymous"` | - |  (default `"user"`) |
| `username` | string | - | @username with or without the leading "@". Used for public t.me profile resolution. |
| `photo` | object | - |  |
| `color` | integer \| string | - | Accent color: palette index (integer) or explicit color string. |
| `emojiStatus` | string | - |  |
| `rank` | string | - |  |
| `isPremium` | boolean | - |  |
| `isVerified` | boolean | - |  |
| `isScam` | boolean | - |  |
| `isFake` | boolean | - |  |

### MessageMedia

Attachment, discriminated by `type`. Renderable subset of Telegram media.

Discriminator `type`: `"photo"` \| `"album"` \| `"paid_media"` \| `"sticker"` \| `"animation"` \| `"video"` \| `"video_note"` \| `"voice"` \| `"audio"` \| `"document"` \| `"poll"` \| `"todo"` \| `"contact"` \| `"dice"` \| `"location"` \| `"venue"` \| `"game"` \| `"invoice"`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | `"photo"` \| `"album"` \| `"paid_media"` \| `"sticker"` \| `"animation"` \| `"video"` \| `"video_note"` \| `"voice"` \| `"audio"` \| `"document"` \| `"poll"` \| `"todo"` \| `"contact"` \| `"dice"` \| `"location"` \| `"venue"` \| `"game"` \| `"invoice"` | yes |  |
| `width` | integer | - |  |
| `height` | integer | - |  |
| `sizes` | [PhotoSize](#photosize)[] | - |  |
| `items` | [MessageMedia](#messagemedia) \| object[] | - | album/paid_media: grouped photos/videos/animations; todo: checklist items. |
| `file` | [FileRef](#fileref) | - |  |
| `thumbnail` | [PhotoSize](#photosize) | - |  |
| `format` | `"static"` \| `"animated"` \| `"video"` | - | sticker. |
| `emoji` | string | - | sticker/dice. |
| `setName` | string | - | sticker. |
| `durationSec` | integer | - | animation/video/video_note/voice/audio. |
| `spoiler` | boolean | - |  |
| `length` | integer | - | video_note diameter. |
| `waveform` | integer[] | - | voice. |
| `title` | string | - | audio/venue/game/invoice/todo. |
| `titleEntities` | [MessageEntity](#messageentity)[] | - | todo title entities. |
| `fileName` | string | - | audio/document. |
| `performer` | string | - | audio. |
| `cover` | [PhotoSize](#photosize) | - |  |
| `mimeType` | string | - | document. |
| `question` | string | - | poll. |
| `options` | object[] | - | poll options. |
| `pollType` | `"regular"` \| `"quiz"` | - |  |
| `anonymous` | boolean | - |  |
| `multipleAnswers` | boolean | - |  |
| `totalVoters` | integer | - |  |
| `closed` | boolean | - |  |
| `othersCanAppend` | boolean | - | todo. |
| `othersCanComplete` | boolean | - | todo. |
| `phoneNumber` | string | - | contact. |
| `firstName` | string | - | contact. |
| `lastName` | string | - | contact. |
| `userId` | integer | - | contact. |
| `value` | integer | - | dice value. |
| `latitude` | number | - | location/venue. |
| `longitude` | number | - | location/venue. |
| `livePeriodSec` | integer | - | location. |
| `address` | string | - | venue. |
| `description` | string | - | game/invoice. |
| `totalAmount` | string | - | invoice formatted amount. |
| `currency` | string | - | invoice. |
| `photo` | [PhotoSize](#photosize) | - |  |
| `preview` | [PhotoSize](#photosize) | - |  |
| `stars` | integer | - | paid_media Telegram Stars amount. |
| `mediaCount` | integer | - | paid_media total locked media count. |
| `unlockText` | string | - | paid_media action label, defaults to "Unlock". |

### MessageEntity

Text formatting entity (1:1 with Bot API MessageEntity). offset/length are in UTF-16 code units.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | `"mention"` \| `"hashtag"` \| `"cashtag"` \| `"bot_command"` \| `"url"` \| `"email"` \| `"phone_number"` \| `"bold"` \| `"italic"` \| `"underline"` \| `"strikethrough"` \| `"spoiler"` \| `"blockquote"` \| `"expandable_blockquote"` \| `"code"` \| `"pre"` \| `"text_link"` \| `"text_mention"` \| `"custom_emoji"` | yes |  |
| `offset` | integer | yes |  |
| `length` | integer | yes |  |
| `language` | string | - | For type=pre. |
| `url` | string | - | For type=text_link. |
| `user` | object | - | For type=text_mention. |
| `customEmojiId` | string | - | For type=custom_emoji. |
| `emojiUrl` | string | - | Optional sprite URL for custom_emoji. |

### ReplyMessage

| Parameter | Type | Required | Description |
|---|---|---|---|
| `id` | integer | - |  |
| `name` | string | yes |  |
| `color` | string | - | Color: hex ("#1b1429"), rgb/rgba, Telegram name-color index, or "transparent". |
| `text` | string | - |  |
| `entities` | [MessageEntity](#messageentity)[] | - |  |
| `mediaType` | string | - |  |
| `thumbnailUrl` | string | - |  |

### ForwardOrigin

Discriminator `type`: `"user"` \| `"hidden_user"` \| `"chat"` \| `"channel"`

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | `"user"` \| `"hidden_user"` \| `"chat"` \| `"channel"` | yes |  |
| `name` | string | - |  |
| `username` | string | - |  |
| `authorSignature` | string | - |  |
| `messageId` | integer | - |  |
| `date` | integer | - | Unix time, seconds. |

### Reaction

| Parameter | Type | Required | Description |
|---|---|---|---|
| `kind` | `"emoji"` \| `"custom_emoji"` \| `"paid"` | yes |  |
| `emoji` | string | - |  |
| `customEmojiId` | string | - |  |
| `emojiUrl` | string | - |  |
| `count` | integer | yes |  |

### InlineButton

Inline keyboard button. Rows are rendered as equal-width columns; long labels are truncated with an ellipsis.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `text` | string | yes | Button label. |
| `type` | `"url"` \| `"callback"` \| `"web_app"` \| `"webView"` \| `"simpleWebView"` \| `"switch_inline"` \| `"switch_inline_current"` \| `"switchBotInline"` \| `"login"` \| `"urlAuth"` \| `"pay"` \| `"buy"` \| `"receipt"` \| `"copy"` \| `"suggestedMessage"` \| `"giftOffer"` \| `"noForwardsRequest"` \| `"openThread"` | - |  (default `"callback"`) |
| `url` | string | - | Target URL for url / web_app / login-like buttons. |
| `style` | [InlineButtonStyle](#inlinebuttonstyle) | - |  |
| `buttonType` | `"approve"` \| `"decline"` \| `"suggestChanges"` \| `"accept"` \| `"reject"` | - | Subtype for suggestedMessage / giftOffer / noForwardsRequest buttons. |

### InlineButtonStyle

Optional Telegram-style tint and custom/premium icon for an inline button.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | `"primary"` \| `"success"` \| `"destructive"` | - | Button tint. |
| `iconId` | string | - | Telegram custom emoji document id. Kept for API compatibility; pass iconUrl for deterministic rendering. |
| `iconUrl` | string | - | Ready-to-render icon image URL/data URI, e.g. a premium custom emoji sprite. |

### PhotoSize

| Parameter | Type | Required | Description |
|---|---|---|---|
| `url` | string | yes | Image source: http(s) URL, data: URI, or raw base64 (png/webp/jpeg/gif; format auto-detected). |
| `fileId` | string | - | Original Bot API file_id, if known. |
| `size` | integer | - | Size in bytes, if known. |
| `width` | integer | yes |  |
| `height` | integer | yes |  |

### FileRef

| Parameter | Type | Required | Description |
|---|---|---|---|
| `url` | string | yes | Image source: http(s) URL, data: URI, or raw base64 (png/webp/jpeg/gif; format auto-detected). |
| `fileId` | string | - | Original Bot API file_id, if known. |
| `size` | integer | - | Size in bytes, if known. |

### Color

Color: hex ("#1b1429"), rgb/rgba, Telegram name-color index, or "transparent".

### Error

| Parameter | Type | Required | Description |
|---|---|---|---|
| `error` | string | yes |  |
| `details` | string[] | - |  |

### WebPagePreview

Telegram-style link preview. Supports article text plus photo/video/audio/document nested media and an optional quick button.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `url` | string | - | Target URL; also used as site-name fallback. |
| `siteName` | string | - | Site name shown in accent color. |
| `title` | string | - |  |
| `description` | string | - |  |
| `photo` | [PhotoSize](#photosize) | - |  |
| `video` | [MessageMedia](#messagemedia) | - |  |
| `audio` | [MessageMedia](#messagemedia) | - |  |
| `document` | [MessageMedia](#messagemedia) | - |  |
| `smallPhoto` | boolean | - | Render photo as an 80px square on the right. |
| `button` | [InlineButton](#inlinebutton) | - |  |
| `inverted` | boolean | - | Show the preview above message text. |

## Request Examples

_Single text message_

```json
{
  "type": "single",
  "backgroundColor": "#1b1429",
  "messages": [
    {
      "from": {
        "id": 1,
        "name": "Telegram",
        "color": 1
      },
      "text": "Hello, world!"
    }
  ]
}
```

_Inline keyboard with tints and a premium icon_

```json
{
  "type": "single",
  "backgroundColor": "#0e1621",
  "messages": [
    {
      "from": {
        "id": 2,
        "name": "Release Bot",
        "color": 1
      },
      "text": "Choose an action:",
      "buttons": [
        [
          {
            "text": "Open site",
            "type": "url",
            "url": "https://t.me",
            "style": {
              "type": "primary"
            }
          },
          {
            "text": "Premium preview",
            "type": "web_app",
            "style": {
              "iconUrl": "data:image/svg+xml;utf8,<svg/>"
            }
          }
        ],
        [
          {
            "text": "Approve",
            "type": "suggestedMessage",
            "buttonType": "approve",
            "style": {
              "type": "success"
            }
          },
          {
            "text": "Request changes",
            "type": "suggestedMessage",
            "buttonType": "suggestChanges",
            "style": {
              "type": "destructive"
            }
          }
        ]
      ]
    }
  ]
}
```
