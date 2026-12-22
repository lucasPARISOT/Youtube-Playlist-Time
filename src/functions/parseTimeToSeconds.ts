/*
 * ============================================================
 * PARSE TIME
 * ============================================================
 */
function parseTimeToSeconds(text: string) {
    if (!text) {
        return 0;
    }
 
    const parts =
        text.trim()
            .split(":")
            .map((part) => part.trim());

    if (
        parts.length < 2 ||
        parts.length > 3 ||
        parts.some(
            (part) =>
                !/^\d+$/.test(part)
        )
    ) {
        return 0;
    }

    const numbers =
        parts.map(Number);

    if (
        numbers.length === 2 &&
        numbers[0] >= 0 &&
        numbers[1] >= 0 &&
        numbers[1] <= 59
    ) {
        return (
            numbers[0] * 60 +
            numbers[1]
        );
    }

    if (
        numbers.length === 3 &&
        numbers[0] >= 0 &&
        numbers[1] >= 0 &&
        numbers[1] <= 59 &&
        numbers[2] >= 0 &&
        numbers[2] <= 59
    ) {
        return (
            numbers[0] * 3600 +
            numbers[1] * 60 +
            numbers[2]
        );
    }

    return 0;
}

export default parseTimeToSeconds