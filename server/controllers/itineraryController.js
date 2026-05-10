const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const generateMockItinerary = (userMessage, budget, travelers, days) => {
  const msg = userMessage.toLowerCase();
  const numDays = parseInt(days) || 7;
  const numTravelers = parseInt(travelers) || 2;
  const totalBudget = parseInt(budget) || 50000;

  let destination = 'Rajasthan';
  let city1 = 'Jaipur', city2 = 'Jodhpur', city3 = 'Udaipur';
  let activities1 = [
    { name: 'Visit Amber Fort', category: 'sightseeing', cost: 500, duration_hours: 3, time_of_day: 'morning' },
    { name: 'Explore City Palace', category: 'culture', cost: 300, duration_hours: 2, time_of_day: 'afternoon' },
    { name: 'Hawa Mahal Photo Stop', category: 'sightseeing', cost: 50, duration_hours: 1, time_of_day: 'morning' },
    { name: 'Local Thali Dinner', category: 'food', cost: 400, duration_hours: 1.5, time_of_day: 'evening' }
  ];
  let activities2 = [
    { name: 'Mehrangarh Fort Tour', category: 'culture', cost: 600, duration_hours: 3, time_of_day: 'morning' },
    { name: 'Blue City Walk', category: 'sightseeing', cost: 0, duration_hours: 2, time_of_day: 'afternoon' },
    { name: 'Rooftop Cafe Sunset', category: 'food', cost: 350, duration_hours: 2, time_of_day: 'evening' }
  ];

  if (msg.includes('goa') || msg.includes('beach')) {
    destination = 'Goa'; city1 = 'North Goa'; city2 = 'South Goa'; city3 = 'Panjim';
    activities1 = [
      { name: 'Baga Beach Morning', category: 'relaxation', cost: 0, duration_hours: 3, time_of_day: 'morning' },
      { name: 'Water Sports (Parasailing + Jet Ski)', category: 'adventure', cost: 2500, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Tito\'s Lane Nightlife', category: 'culture', cost: 1500, duration_hours: 4, time_of_day: 'night' }
    ];
    activities2 = [
      { name: 'Palolem Beach Relaxation', category: 'relaxation', cost: 0, duration_hours: 4, time_of_day: 'morning' },
      { name: 'Dolphin Spotting Trip', category: 'adventure', cost: 800, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Seafood Dinner at Beach Shack', category: 'food', cost: 1200, duration_hours: 2, time_of_day: 'evening' }
    ];
  } else if (msg.includes('kerala') || msg.includes('backwater')) {
    destination = 'Kerala'; city1 = 'Kochi'; city2 = 'Alleppey'; city3 = 'Munnar';
    activities1 = [
      { name: 'Fort Kochi Heritage Walk', category: 'culture', cost: 200, duration_hours: 3, time_of_day: 'morning' },
      { name: 'Chinese Fishing Nets Visit', category: 'sightseeing', cost: 0, duration_hours: 1, time_of_day: 'afternoon' },
      { name: 'Kerala Sadya Meal', category: 'food', cost: 350, duration_hours: 1, time_of_day: 'afternoon' }
    ];
    activities2 = [
      { name: 'Alleppey Houseboat Cruise', category: 'relaxation', cost: 8000, duration_hours: 6, time_of_day: 'morning' },
      { name: 'Backwater Village Walk', category: 'culture', cost: 500, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Sunset on Vembanad Lake', category: 'relaxation', cost: 0, duration_hours: 1.5, time_of_day: 'evening' }
    ];
  } else if (msg.includes('manali') || msg.includes('himachal') || msg.includes('mountain')) {
    destination = 'Himachal Pradesh'; city1 = 'Manali'; city2 = 'Solang Valley'; city3 = 'Old Manali';
    activities1 = [
      { name: 'Rohtang Pass Snow Trip', category: 'adventure', cost: 2500, duration_hours: 6, time_of_day: 'morning' },
      { name: 'Hadimba Temple Visit', category: 'culture', cost: 0, duration_hours: 1.5, time_of_day: 'afternoon' },
      { name: 'River Rafting on Beas', category: 'adventure', cost: 800, duration_hours: 2, time_of_day: 'afternoon' }
    ];
    activities2 = [
      { name: 'Solang Valley Paragliding', category: 'adventure', cost: 2500, duration_hours: 2, time_of_day: 'morning' },
      { name: 'Zorbing & Snow Activities', category: 'adventure', cost: 1000, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Cafe Culture in Old Manali', category: 'food', cost: 400, duration_hours: 2, time_of_day: 'evening' }
    ];
  } else if (msg.includes('ladakh') || msg.includes('leh')) {
    destination = 'Ladakh'; city1 = 'Leh'; city2 = 'Pangong Lake'; city3 = 'Nubra Valley';
    activities1 = [
      { name: 'Leh Palace & Shanti Stupa', category: 'culture', cost: 300, duration_hours: 3, time_of_day: 'morning' },
      { name: 'Local Market Exploration', category: 'shopping', cost: 2000, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Acclimatization Walk', category: 'relaxation', cost: 0, duration_hours: 2, time_of_day: 'evening' }
    ];
    activities2 = [
      { name: 'Pangong Lake Sunrise', category: 'sightseeing', cost: 0, duration_hours: 3, time_of_day: 'morning' },
      { name: 'Chang La Pass Trek', category: 'adventure', cost: 500, duration_hours: 4, time_of_day: 'morning' },
      { name: 'Camping by the Lake', category: 'relaxation', cost: 3000, duration_hours: 8, time_of_day: 'night' }
    ];
  } else if (msg.includes('rishikesh') || msg.includes('uttarakhand') || msg.includes('haridwar')) {
    destination = 'Uttarakhand'; city1 = 'Rishikesh'; city2 = 'Haridwar'; city3 = 'Mussoorie';
    activities1 = [
      { name: 'White Water Rafting (Grade III-IV)', category: 'adventure', cost: 1500, duration_hours: 3, time_of_day: 'morning' },
      { name: 'Laxman Jhula & Ram Jhula Walk', category: 'sightseeing', cost: 0, duration_hours: 2, time_of_day: 'afternoon' },
      { name: 'Yoga & Meditation Session', category: 'relaxation', cost: 500, duration_hours: 2, time_of_day: 'morning' },
      { name: 'Ganga Aarti at Triveni Ghat', category: 'culture', cost: 0, duration_hours: 1.5, time_of_day: 'evening' }
    ];
    activities2 = [
      { name: 'Haridwar Ghat Darshan', category: 'culture', cost: 0, duration_hours: 2, time_of_day: 'morning' },
      { name: 'Har Ki Pauri Holy Dip', category: 'culture', cost: 0, duration_hours: 1, time_of_day: 'morning' },
      { name: 'Bungee Jumping at Mohan Chatti', category: 'adventure', cost: 3500, duration_hours: 2, time_of_day: 'afternoon' }
    ];
  }

  const daysPerStop = Math.max(1, Math.floor(numDays / 3));
  const stayPerStop = Math.round(totalBudget * 0.30 / 3);
  const foodPerStop = Math.round(totalBudget * 0.20 / 3);

  return {
    trip_name: `${destination} Adventure`,
    total_days: numDays,
    traveler_count: numTravelers,
    total_estimated_cost: totalBudget,
    travel_style: totalBudget < 20000 ? 'backpacker' : totalBudget > 80000 ? 'splurge' : 'balanced',
    stops: [
      { city: city1, country: 'India', days: daysPerStop, estimated_stay_cost: stayPerStop, estimated_food_cost: foodPerStop, activities: activities1 },
      { city: city2, country: 'India', days: daysPerStop, estimated_stay_cost: stayPerStop, estimated_food_cost: foodPerStop, activities: activities2 },
      { city: city3, country: 'India', days: numDays - (daysPerStop * 2), estimated_stay_cost: stayPerStop, estimated_food_cost: foodPerStop, activities: activities1.slice(0, 2) }
    ],
    budget_breakdown: {
      transport: Math.round(totalBudget * 0.25),
      accommodation: Math.round(totalBudget * 0.30),
      activities: Math.round(totalBudget * 0.20),
      food: Math.round(totalBudget * 0.15),
      miscellaneous: Math.round(totalBudget * 0.10),
      total: totalBudget
    },
    backpacker_total: Math.round(totalBudget * 0.6),
    balanced_total: totalBudget,
    splurge_total: Math.round(totalBudget * 1.8)
  };
};

exports.generateItinerary = async (req, res) => {
  const { userMessage, budget, travelers, days } = req.body;

  const systemPrompt = `You are an expert travel planner. Given a user's travel request, generate a detailed itinerary.
You MUST respond ONLY with a valid JSON object — no extra text, no markdown, no backticks.
The JSON must follow this exact structure:
{
  "trip_name": "string",
  "total_days": number,
  "traveler_count": number,
  "total_estimated_cost": number,
  "travel_style": "backpacker|balanced|splurge",
  "stops": [{ "city": "string", "country": "string", "days": number, "estimated_stay_cost": number, "estimated_food_cost": number, "activities": [{ "name": "string", "category": "sightseeing|food|adventure|culture|shopping|relaxation", "cost": number, "duration_hours": number, "time_of_day": "morning|afternoon|evening|night" }] }],
  "budget_breakdown": { "transport": number, "accommodation": number, "activities": number, "food": number, "miscellaneous": number, "total": number },
  "backpacker_total": number,
  "balanced_total": number,
  "splurge_total": number
}
All costs should be in Indian Rupees (INR). Be realistic with costs.`;

  try {
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 4000,
      system: systemPrompt,
      messages: [{ role: 'user', content: `Plan a trip: ${userMessage}. Budget: ₹${budget || 'flexible'}. Travelers: ${travelers || 1}. Days: ${days || 'flexible'}.` }]
    });
    const text = response.content[0].text.trim();
    const jsonStart = text.indexOf('{');
    const jsonEnd = text.lastIndexOf('}') + 1;
    const itinerary = JSON.parse(text.slice(jsonStart, jsonEnd));
    res.json(itinerary);
  } catch (err) {
    console.log('Claude API unavailable — using smart demo itinerary');
    res.json(generateMockItinerary(userMessage, budget, travelers, days));
  }
};
