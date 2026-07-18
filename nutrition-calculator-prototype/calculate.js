/**
 * Nutrition targets from body weight (kg only).
 * Formulas from whiteboard prototype.
 */
function calculateNutrition(kg) {
  const weight = Number(kg)
  if (!Number.isFinite(weight) || weight <= 0) {
    throw new Error('kg must be a positive number')
  }

  const calories = weight * 26
  const protein = weight * 2
  const fat = calories / 30
  const fiber = calories * 0.014
  const water = weight / 30
  const carbs = (calories - protein * 4 - fat * 9) / 4

  return {
    kg: weight,
    calories,
    protein,
    fat,
    fiber,
    water,
    carbs,
  }
}

function round(value, digits = 1) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function formatResults(result) {
  return [
    { metric: 'Calories', value: round(result.calories, 0), unit: 'kcal', formula: 'kg × 26' },
    { metric: 'Protein', value: round(result.protein, 1), unit: 'g', formula: 'kg × 2' },
    { metric: 'Fat', value: round(result.fat, 1), unit: 'g', formula: 'cal ÷ 30' },
    { metric: 'Fiber', value: round(result.fiber, 1), unit: 'g', formula: 'cal × 0.014' },
    { metric: 'Water', value: round(result.water, 2), unit: 'L', formula: 'kg ÷ 30' },
    {
      metric: 'Carbs',
      value: round(result.carbs, 1),
      unit: 'g',
      formula: '((cal − prot×4) − fat×9) ÷ 4',
    },
  ]
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateNutrition, formatResults, round }
}
