export const LAGOS_TIME_ZONE = "Africa/Lagos";

export const birthDate = {
  year: 2008,
  month: 5,
  day: 11,
  hour: 0,
  minute: 5,
} as const;

export type CalendarDate = {
  year: number;
  month: number;
  day: number;
};

export type Age = {
  years: number;
  months: number;
  days: number;
};

const lagosDateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: LAGOS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getLagosDateTime(date: Date) {
  const values: Record<string, number> = {};

  for (const part of lagosDateTimeFormatter.formatToParts(date)) {
    if (part.type !== "literal") {
      values[part.type] = Number(part.value);
    }
  }

  return {
    year: values.year,
    month: values.month,
    day: values.day,
    hour: values.hour,
    minute: values.minute,
    second: values.second,
  };
}

function toUtcDate(date: CalendarDate) {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function addDays(date: CalendarDate, days: number): CalendarDate {
  const result = toUtcDate(date);
  result.setUTCDate(result.getUTCDate() + days);

  return {
    year: result.getUTCFullYear(),
    month: result.getUTCMonth() + 1,
    day: result.getUTCDate(),
  };
}

function addMonths(date: CalendarDate, months: number): CalendarDate {
  const monthIndex = date.month - 1 + months;
  const year = date.year + Math.floor(monthIndex / 12);
  const month = ((monthIndex % 12) + 12) % 12 + 1;

  return {
    year,
    month,
    day: Math.min(date.day, daysInMonth(year, month)),
  };
}

function compareCalendarDates(a: CalendarDate, b: CalendarDate) {
  return toUtcDate(a).getTime() - toUtcDate(b).getTime();
}

function differenceInCalendarDays(start: CalendarDate, end: CalendarDate) {
  return Math.round(
    (toUtcDate(end).getTime() - toUtcDate(start).getTime()) / 86_400_000,
  );
}

export function calculateCalendarAge(
  birth: CalendarDate,
  current: CalendarDate,
): Age {
  if (compareCalendarDates(current, birth) < 0) {
    return { years: 0, months: 0, days: 0 };
  }

  let months =
    (current.year - birth.year) * 12 + current.month - birth.month;
  let anchor = addMonths(birth, months);

  if (compareCalendarDates(anchor, current) > 0) {
    months -= 1;
    anchor = addMonths(birth, months);
  }

  return {
    years: Math.floor(months / 12),
    months: months % 12,
    days: differenceInCalendarDays(anchor, current),
  };
}

export function calculateAge(now = new Date()): Age {
  const current = getLagosDateTime(now);
  let currentDate: CalendarDate = {
    year: current.year,
    month: current.month,
    day: current.day,
  };

  const currentSeconds =
    current.hour * 3600 + current.minute * 60 + current.second;
  const birthSeconds = birthDate.hour * 3600 + birthDate.minute * 60;

  if (currentSeconds < birthSeconds) {
    currentDate = addDays(currentDate, -1);
  }

  return calculateCalendarAge(birthDate, currentDate);
}

export function formatAge(age: Age) {
  return `${age.years} ${age.years === 1 ? "year" : "years"}, ${
    age.months
  } ${age.months === 1 ? "month" : "months"}, ${age.days} ${
    age.days === 1 ? "day" : "days"
  }`;
}
