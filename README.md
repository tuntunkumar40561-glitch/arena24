# Arena24

Arena24 is a bilingual Hindi + English multiplayer arcade website concept.

## Features

- 30 playable game listings
- Action, Racing, Party, Board and Trivia categories
- Search and category filters
- Hindi / English language toggle
- Responsive mobile and desktop layout
- Multiplayer match lobby demo
- Top players section

## Run locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Next phase

The lobby currently demonstrates the interface. Real matchmaking and multiplayer gameplay require Socket.IO/WebSockets plus a database and game-specific server logic.
