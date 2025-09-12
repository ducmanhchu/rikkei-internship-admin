export function dropElement<E>(element: E, array: readonly E[]): readonly E[] {
    const idx = array.indexOf(element);
    if (idx == -1) return array;
    return [...array.slice(0, idx), ...array.slice(idx + 1)];
}

export function putElement<E>(element: E, array: readonly E[]): readonly E[] {
    return [...array, element];
}

export function toggleElement<E>(element: E, array: readonly E[]): readonly E[] {
    return array.includes(element) ? dropElement(element, array) : putElement(element, array);
}