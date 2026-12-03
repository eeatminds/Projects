# Third-party Claude skills

`scripts/sync-skills.sh` copied these skills unchanged from their upstream
repositories into `.claude/skills/`. Each skill folder keeps its upstream
`LICENSE` file. Run the script again to update them.

| Skill | Source | Commit | License |
| --- | --- | --- | --- |
| `astryx` | [meta/astryx](https://github.com/meta/astryx/tree/4b33c7d87289c1ec561da7401a0df10dc68dcf3c/plugins/astryx/skills/astryx) | `4b33c7d87289` | MIT |
| `hallmark` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark) | `04977e15f3df` | MIT |
| `21st-ui` | [21st-dev/magic-mcp](https://github.com/21st-dev/magic-mcp/tree/6b5299e8a83ceffa73d4fc4e148905bb3eeeeb55/skills/21st-ui) | `6b5299e8a83c` | ISC |
| `hairline-create` | [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/skills/hairline-create) | `034f4bf9902c` | MIT |
| `hairline-adopt` | [lucasmarkes/hairline](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/skills/hairline-adopt) | `034f4bf9902c` | MIT |
| `unslop` | [heydamir/unslop](https://github.com/heydamir/unslop/tree/620163eedb3529d9cd23a3994ed8d287d06f760d/skills/unslop) | `620163eedb35` | CC-BY-4.0 |

The unslop skill was created by Damir Sokolovsky ([@heydamir](https://x.com/heydamir))
and is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
keep this credit in any copy or adaptation.
