

export const getBodyPartChildren = (part) => {
    if (!part) return []

    return Object.entries(part)
        .filter(([key]) => key !== "parent")
        .flatMap(([key, value]) => {

            if (isBodyPart(value)) {
                return [{ key, part: value }]
            }

            if (Array.isArray(value)) {
                return value
                    .filter(isBodyPart)
                    .map((child, index) => ({
                        key: `${key}-${index}`,
                        part: child
                    }))
            }

            return []
        })
}

export const isBodyPart = (value) => {
    return (
        value !== null &&
        typeof value === "object" &&
        typeof value.hp === "number" &&
        typeof value.partType === "string"
    )
}
