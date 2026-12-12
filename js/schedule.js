const dateOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
};

const clockOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
};

const getUtcOffset = (date, timeZone) => {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'shortOffset'
    }).formatToParts(date);
    const offset = parts.find(part => part.type === 'timeZoneName')?.value;

    return offset?.replace('GMT', 'UTC') ?? 'UTC';
};

const formatTime = (date, timeZone, format) => {
    if(format == "stream-details"){
        const dateFormatter = new Intl.DateTimeFormat('en-GB', {
            ...streamDateOptions,
            timeZone
        });
        const clockFormatter = new Intl.DateTimeFormat('en-GB', {
            ...clockOptions,
            timeZone
        });
        return {
            clock: clockFormatter.format(date),
            date: dateFormatter.format(date)
        };
    } else {
        const dateFormatter = new Intl.DateTimeFormat('en-GB', {
            ...dateOptions,
            timeZone
        });
        const clockFormatter = new Intl.DateTimeFormat('en-GB', {
            ...clockOptions,
            timeZone
        });
        return {
            clock: clockFormatter.format(date),
            date: dateFormatter.format(date)
        }; 
    }
};

const updateTime = (container, date, timeZone, timezoneLabel) => {
    const formatted = formatTime(date, timeZone);
    const clock = container.querySelector('.time-clock');
    const dateElement = container.querySelector('.time-date');
    const zone = container.querySelector('.time-zone');
    const isoDate = date.toISOString();

    clock.textContent = formatted.clock;
    clock.dateTime = isoDate;
    dateElement.textContent = formatted.date;
    dateElement.dateTime = isoDate;
    zone.textContent = `${getUtcOffset(date, timeZone)} (${timezoneLabel})`;
};

const updateTimes = () => {
    const now = new Date();
    const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const myTime = document.querySelector('.my-time');
    const localTime = document.querySelector('.local-time');

    if (myTime) {
        updateTime(myTime, now, 'UTC', 'UTC');
    }

    if (localTime) {
        updateTime(localTime, now, localTimezone, localTimezone);
    }
};

if (document.querySelector('.my-time, .local-time')) {
    updateTimes();
    setInterval(updateTimes, 1000);
}

// Stream card dateTime's

const streamDateOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
};

const updateStreamCard = (stream) => {
    const dateTime = stream.getAttribute('data-streamdatetime');
    const date = new Date(dateTime);

    if (!dateTime || Number.isNaN(date.getTime())) {
        console.error('Invalid stream date:', dateTime);
        return;
    }

    const offsetMatch = dateTime.match(/([+-])(\d{2}):?(\d{2})$/);
    const offsetMinutes = offsetMatch
        ? (Number(offsetMatch[2]) * 60 + Number(offsetMatch[3])) * (offsetMatch[1] === '+' ? 1 : -1)
        : 0;
    const streamTime = formatTime(
        new Date(date.getTime() + offsetMinutes * 60_000),
        'UTC',
        "stream-details"
    );
    const utcTime = formatTime(date, 'UTC', "stream-details");
    const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const localTime = formatTime(date, localTimezone, "stream-details");
    const isoDate = date.toISOString();

    const updateDisplay = (timeSelector, dateSelector, formatted) => {
        const clock = stream.querySelector(timeSelector);
        const dateElement = clock?.closest('.time-stack')?.querySelector(dateSelector);

        if (!clock || !dateElement) {
            return;
        }

        clock.textContent = formatted.clock;
        clock.dateTime = isoDate;
        dateElement.textContent = formatted.date;
    };

    updateDisplay('.stream-my-time', '.stream-my-date', streamTime);
    updateDisplay('.stream-UTC-time', '.stream-local-date', utcTime);
    updateDisplay('.stream-local-time', '.stream-my-date', localTime);
};

document.querySelectorAll('.stream-box[data-streamdatetime]').forEach(updateStreamCard);