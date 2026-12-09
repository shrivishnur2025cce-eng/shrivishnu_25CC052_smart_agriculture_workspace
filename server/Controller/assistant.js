export function getSuggestion(req, res) {
  const question = String(req.body.question || '').toLowerCase();
  let answer = 'Start by observing your crop regularly. Check the leaves, soil moisture and plant growth. Keep notes so you can notice changes early.';

  if (question.includes('water') || question.includes('irrigat')) {
    answer = 'Basic irrigation tip: check soil moisture before watering. Water near the root zone when appropriate, avoid waterlogging, and adjust watering based on crop stage, soil type and local weather.';
  } else if (question.includes('pest') || question.includes('insect') || question.includes('bug')) {
    answer = 'Pest-check tip: inspect both sides of leaves and look for holes, eggs or unusual spots. Remove affected plant parts when suitable, keep the field clean, and identify the pest before choosing any treatment. Ask a local agriculture officer before using pesticides.';
  } else if (question.includes('soil') || question.includes('fertil')) {
    answer = 'Soil-care tip: use a soil test to understand nutrient needs. Add well-decomposed organic matter where suitable, avoid applying fertilizer without knowing the crop requirement, and maintain good drainage.';
  } else if (question.includes('rice') || question.includes('paddy')) {
    answer = 'Rice care tip: monitor field water levels, check for weeds and inspect plants regularly. Water needs vary by growth stage, soil and local conditions, so follow regional agricultural guidance.';
  } else if (question.includes('tomato')) {
    answer = 'Tomato care tip: provide support to plants, avoid wetting leaves while watering, maintain airflow and inspect leaves and fruits for early signs of pests or disease.';
  } else if (question.includes('banana')) {
    answer = 'Banana care tip: maintain suitable soil moisture and drainage, remove dry leaves carefully and monitor plants for pests. Nutrient and water needs depend on plant age and local soil conditions.';
  }

  res.json({ answer, type: 'rule-based-demo' });
}
