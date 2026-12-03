# Projects
Eeat minds project

## Claude skills

Six design skills are committed in [`.claude/skills/`](.claude/skills/), so Claude Code
loads them in every session on this repo, including cloud sessions started from the
Claude app. There is nothing to install.

| Skill | Use it for | Type | From |
| --- | --- | --- | --- |
| `hallmark` | Building a new page or site that doesn't look AI-generated: 50 themes and a lint pass in a real browser | `/hallmark <what to build>`<br>`/hallmark redesign <path>`<br>`/hallmark audit <path>` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) |
| `unslop` | Fixing a screen that already looks AI-made: an audit, a direction, then spacing, color, type and copy passes | `/unslop <screen, file or URL>` | [heydamir/unslop](https://github.com/heydamir/unslop) |
| `21st-ui` | Finding and installing ready-made React and Tailwind components and brand logos from 21st.dev | `/21st-ui <what you need>` | [21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp) |
| `astryx` | Building UI with Meta's Astryx design system | `/astryx` | [meta/astryx](https://github.com/meta/astryx) |
| `hairline-create` | Drawing a new isometric line figure that reacts to the pointer, as one HTML file | `/hairline-create <idea>` | [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline) |
| `hairline-adopt` | Turning an SVG icon or logo into a Hairline figure | `/hairline-adopt <file.svg>` | [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline) |

Claude also picks one up by itself when a request matches it.

### Setup that still needs you

- **A 21st API key.** `21st-ui` works through the 21st MCP server that
  [`.mcp.json`](.mcp.json) connects (`https://21st.dev/api/mcp`). Get a free key at
  [21st.dev/mcp](https://21st.dev/mcp), then:
  - for cloud sessions, add it to the cloud environment as a network secret for host
    `21st.dev`, header `x-api-key`, no prefix. The proxy adds it to each request, so the
    key never goes in the repo;
  - on your own computer, run `export API_KEY_21ST=<your key>` before you start Claude Code.
- **Tools some skills use, if you want those parts** (all optional):
  - `astryx` runs the Astryx CLI: `npm i -g @astryxdesign/cli`.
  - `hallmark` needs `npm i -g puppeteer-core` and Chrome for its browser checks, and
    `TOGETHER_API_KEY` for generated mock-ups.
  - `unslop` needs Playwright (`npm install -D playwright`, then
    `npx playwright install chromium`) to save a live site or render its story video,
    and ffmpeg for the video as well.
  - `hairline-create` installs `playwright-core` into `~/.cache/hairline-look` the first
    time it checks a figure in a browser.

### Installing them somewhere else

To use these skills outside this repo, install them as plugins.

**Claude Code on your computer.** Type these in the Claude Code prompt, then run
`/reload-plugins` or start a new session:

```
/plugin marketplace add Nutlope/hallmark
/plugin install hallmark@hallmark

/plugin marketplace add heydamir/unslop
/plugin install unslop@heydamir

/plugin marketplace add 21st-dev/magic-mcp
/plugin install 21st@21st-dev

/plugin marketplace add meta/astryx
/plugin install astryx@astryx
```

From a shell, use the same arguments after `claude plugin`, for example
`claude plugin marketplace add Nutlope/hallmark` and then
`claude plugin install hallmark@hallmark`.

Hairline has no plugin marketplace. Its own install command copies both skills into
the current project, or into every project with `-g`:

```bash
npx skills add lucasmarkes/hairline
```

**The Claude app and cloud sessions.** There, `/plugin` opens a plugins page instead of
running the command, and a cloud session ignores marketplaces that a repo lists. Add
the plugins to your claude.ai account instead:

1. Open [claude.ai/customize/plugins](https://claude.ai/customize/plugins).
2. Select **Add**, then **Add marketplace**, and enter `Nutlope/hallmark`.
3. Add the hallmark plugin it lists.
4. Do the same for `heydamir/unslop` and `meta/astryx`. The 21st plugin is already
   listed under **Discover**.
5. Start a new session.

Plugins on your account reach every cloud session and claude.ai chat. In this repo they
duplicate the copies in `.claude/skills/`, which is harmless: the short names, such as
`/hallmark`, run the repo's copy.

### Updating

[`scripts/sync-skills.sh`](scripts/sync-skills.sh) copies all six skills again from their
repos and records each source commit in [THIRD_PARTY_SKILLS.md](THIRD_PARTY_SKILLS.md),
along with their licenses. Read `git diff .claude/skills` before you commit an update:
these files are instructions Claude follows.
