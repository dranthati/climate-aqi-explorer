// Demonstration dataset only. Replace with a trusted live weather/AQI API for production.
export const locations = [
  {
    id: "delhi", city: "New Delhi", country: "India", flag: "🇮🇳", region: "South Asia",
    aqi: 168, temperature: 24, humidity: 46, wind: 9, rainfall: 2.1,
    condition: "Hazy", trend: [112, 126, 119, 143, 138, 154, 168],
    climateNote: "Dry winter conditions can contribute to particulate build-up."
  },
  {
    id: "london", city: "London", country: "United Kingdom", flag: "🇬🇧", region: "Europe",
    aqi: 38, temperature: 11, humidity: 72, wind: 14, rainfall: 4.8,
    condition: "Cloudy", trend: [44, 41, 48, 36, 42, 34, 38],
    climateNote: "Cool, maritime conditions with frequent cloud cover."
  },
  {
    id: "new-york", city: "New York", country: "United States", flag: "🇺🇸", region: "North America",
    aqi: 54, temperature: 16, humidity: 58, wind: 12, rainfall: 3.4,
    condition: "Partly cloudy", trend: [61, 57, 52, 49, 58, 51, 54],
    climateNote: "Variable spring-like conditions and moderate humidity."
  },
  {
    id: "tokyo", city: "Tokyo", country: "Japan", flag: "🇯🇵", region: "East Asia",
    aqi: 72, temperature: 19, humidity: 63, wind: 11, rainfall: 6.2,
    condition: "Light rain", trend: [65, 69, 74, 68, 81, 76, 72],
    climateNote: "Seasonal rainfall and coastal influences shape local conditions."
  },
  {
    id: "sao-paulo", city: "São Paulo", country: "Brazil", flag: "🇧🇷", region: "South America",
    aqi: 91, temperature: 23, humidity: 68, wind: 8, rainfall: 5.6,
    condition: "Overcast", trend: [84, 88, 79, 93, 96, 87, 91],
    climateNote: "Urban emissions and changing rainfall patterns are important factors."
  },
  {
    id: "cape-town", city: "Cape Town", country: "South Africa", flag: "🇿🇦", region: "Africa",
    aqi: 29, temperature: 21, humidity: 57, wind: 18, rainfall: 1.2,
    condition: "Clear", trend: [35, 31, 28, 32, 25, 27, 29],
    climateNote: "Coastal winds often help disperse locally generated pollutants."
  },
  {
    id: "sydney", city: "Sydney", country: "Australia", flag: "🇦🇺", region: "Oceania",
    aqi: 43, temperature: 22, humidity: 61, wind: 16, rainfall: 2.7,
    condition: "Sunny", trend: [49, 46, 42, 45, 39, 41, 43],
    climateNote: "Coastal conditions influence temperature, wind, and humidity."
  },
  {
    id: "singapore", city: "Singapore", country: "Singapore", flag: "🇸🇬", region: "Southeast Asia",
    aqi: 64, temperature: 30, humidity: 78, wind: 10, rainfall: 7.1,
    condition: "Humid", trend: [58, 62, 67, 63, 70, 61, 64],
    climateNote: "Equatorial heat and humidity persist through much of the year."
  }
];

export const regions = ["All regions", ...new Set(locations.map((item) => item.region))];
