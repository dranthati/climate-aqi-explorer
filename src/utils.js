export function getAqiStatus(aqi) {
  if (aqi <= 50) return { label: "Good", tone: "good", advice: "Air quality is considered satisfactory." };
  if (aqi <= 100) return { label: "Moderate", tone: "moderate", advice: "Acceptable; unusually sensitive people may be affected." };
  if (aqi <= 150) return { label: "Unhealthy for sensitive groups", tone: "sensitive", advice: "Sensitive groups should consider reducing prolonged outdoor exertion." };
  if (aqi <= 200) return { label: "Unhealthy", tone: "unhealthy", advice: "Everyone may begin to experience health effects." };
  if (aqi <= 300) return { label: "Very unhealthy", tone: "very-unhealthy", advice: "Health alert: reduce outdoor exertion." };
  return { label: "Hazardous", tone: "hazardous", advice: "Health warning: avoid outdoor exertion where possible." };
}

export function getAqiWidth(aqi) {
  return `${Math.min(Math.max((aqi / 300) * 100, 4), 100)}%`;
}
