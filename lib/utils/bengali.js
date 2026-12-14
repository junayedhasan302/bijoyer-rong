const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliDigits(value) {
  return String(value).replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
}

/**
 * Computes Victory Day (16 December) status in Asia/Dhaka timezone (UTC+6).
 * Returns:
 * - mode: 'countdown' | 'victory_day' | 'commemorative'
 * - days, hours, minutes, seconds (for countdown)
 * - dhakaYear: current year in Dhaka
 * - anniversaryYears: years since 1971
 */
export function getVictoryDayStatus(now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = {};
  for (const p of formatter.formatToParts(now)) {
    if (p.type !== "literal") parts[p.type] = Number(p.value);
  }

  const year = parts.year;
  const month = parts.month; // 1-12
  const day = parts.day;
  const hour = parts.hour === 24 ? 0 : parts.hour;
  const minute = parts.minute;
  const second = parts.second;

  const anniversaryYears = year - 1971;

  // On 16 December in Asia/Dhaka
  if (month === 12 && day === 16) {
    return {
      mode: "victory_day",
      dhakaYear: year,
      anniversaryYears,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  // After 16 December (17 Dec - 31 Dec): show commemorative message rather than negative countdown
  if (month === 12 && day > 16) {
    return {
      mode: "commemorative",
      dhakaYear: year,
      anniversaryYears,
      daysSince: day - 16,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  // Before 16 December of current Dhaka year: countdown to Dec 16 00:00:00 Asia/Dhaka (UTC+06:00)
  const targetUtcMs = Date.UTC(year, 11, 16, 0, 0, 0) - 6 * 60 * 60 * 1000;
  const currentUtcMs =
    Date.UTC(year, month - 1, day, hour, minute, second) - 6 * 60 * 60 * 1000;
  const diffSec = Math.max(0, Math.floor((targetUtcMs - currentUtcMs) / 1000));

  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  return {
    mode: "countdown",
    dhakaYear: year,
    anniversaryYears,
    days,
    hours,
    minutes,
    seconds,
  };
}
