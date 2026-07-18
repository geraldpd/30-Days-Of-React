# Nutrition Calculator Prototype

Takes **one parameter**: body weight in `kg`. All other targets are derived.

## Formulas

| Metric   | Formula                         |
| -------- | ------------------------------- |
| Calories | `kg × 26`                       |
| Protein  | `kg × 2` (g)                    |
| Fat      | `cal ÷ 30` (g)                  |
| Fiber    | `cal × 0.014` (g)               |
| Water    | `kg ÷ 30` (L)                   |
| Carbs    | `((cal − prot×4) − fat×9) ÷ 4` (g) |

## Use

Open `index.html` in a browser, or from this folder:

```bash
node -e "const { calculateNutrition, formatResults } = require('./calculate.js'); console.table(formatResults(calculateNutrition(75)))"
```

## Chat / API-style usage

Pass only `kg`. Example input: `75` → returns the table above for that weight.
