
import { useState } from "react"
import { getBodyPartChildren } from "../non_jsx_scripts/bodyPartsUtils"
import { BodyPartActions } from "./BodyPartActions"

export const BodyPartNode = ({ part }) => {
    const [isSelected, setIsSelected] = useState(false)
    const [, forceUpdate] = useState(0)

    if (!part) return null

    const children = getBodyPartChildren(part)

    const handleClick = (e) => {
        e.stopPropagation()
        setIsSelected(prev => !prev)
    }

    const refresh = () => {
        forceUpdate(prev => prev + 1)
    }

    const classNames = [
        "body-part",
        part.partType,
        part.orientation,
        part.isDestroyed ? "destroyed" : ""
    ].filter(Boolean).join(" ")

    return (
        <div className={classNames}>

            <div
                className={`body-part-visual ${isSelected ? "selected" : ""}`}
                onClick={handleClick}
                data-part-type={part.partType}
            >
                {/* <span className="body-part-name">
                    {part.name}
                </span> */}

                <span className="body-part-hp">
                    {part.hp}/{part.maxHp}
                </span>

                {part.isDestroyed && (
                    <span className="destroyed-label">
                        X
                    </span>
                )}
            </div>

            {isSelected && (
                <BodyPartActions
                    part={part}
                    onUpdate={refresh}
                    onClose={() => setIsSelected(false)}
                />
            )}

            {children.length > 0 && (
                <div className="body-part-children">

                    {children.map(({ key, part: child }) => (
                        <BodyPartNode
                            key={key}
                            part={child}
                        />
                    ))}

                </div>
            )}

        </div>
    )
}
