export const HOUR_HEIGHT = 100
export const START_HOUR = 8
export const END_HOUR = 18

export const getMinutes = (time: string) => {
    const [h, m] = time.split(':').map(Number)
    return h * 60 + m
}

export const getTopOffset = (start: string) =>
    ((getMinutes(start) - START_HOUR * 60) / 60) * HOUR_HEIGHT

export const getHeight = (start: string, end: string) =>
    ((getMinutes(end) - getMinutes(start)) / 60) * HOUR_HEIGHT
