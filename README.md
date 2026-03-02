# AI Merit Badge Games

Interactive games for exploring AI concepts, designed for teaching the [Artificial Intelligence merit badge](https://www.scouting.org/merit-badges/artificial-intelligence/) with Scouts BSA. The scenarios are pulled from the [Note to Counselor: Artificial Intelligence (AI) Merit Badge](https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Note-to-Counselor-Artificial-Intelligence-(AI)-Merit-Badge.pdf) (Scouting America).

## Games

- **AI or Not** — Guess whether each scenario involves AI or not. Build awareness of where AI is used in everyday life.
- **What Would You Do** — Work through ethical AI scenarios. Discuss key considerations, Scout Law connections, and discussion questions with your group.

## Scenario Content

Game scenarios are authored in markdown under `notes/` and then translated into the data files used by the app.

| Game | Notes source | Data output |
|------|---------------|-------------|
| AI or Not | `notes/ai_or_not.md` | `src/data/scenarios.js` |
| What Would You Do | `notes/what_would_you_do.md` | `src/data/whatWouldYouDo.json` |

**AI or Not** — Each scenario in the notes includes a title, description, answer (AI or Not AI), explanation, discussion points, optional Scout connection, and follow-up questions. These are translated into the `scenarios` array in `scenarios.js` with fields: `id`, `title`, `description`, `answer`, `explanation`, `discuss`, `scoutConnection`, `followUpQuestions`.

**What Would You Do** — Each scenario includes a title, description, key considerations (grouped sections with items), Scout Law connections, and discussion questions. These are translated into `whatWouldYouDo.json` with scenarios containing: `id`, `title`, `description`, `keyConsiderations` (array of `{ section, items }`), `scoutLawConnections`, and `discussionQuestions`.

Translation is done manually when adding or updating scenarios.

**Attribution:** The scenario content (titles, descriptions, key considerations, discussion questions, etc.) is copyrighted intellectual property of Scouting America. This project does not claim ownership of that content; it is used here solely to support merit badge instruction.

## Tech Stack

- React 18
- Vite
- Tailwind CSS

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to get started.

## Acknowledgments

This project was developed with the assistance of an AI coding agent.

## License

This software is released under the [MIT License](LICENSE). The scenario content in `notes/`, `src/data/scenarios.js`, and `src/data/whatWouldYouDo.json` is copyrighted by Scouting America and is not covered by this license.
