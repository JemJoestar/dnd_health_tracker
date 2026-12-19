
import { useState } from "react"
import { Character } from "../non_jsx_scripts/classes/Character"
import { RacesEnum } from "../non_jsx_scripts/classes/enums"
import { BodyPartNode } from "./BodyPartNode"

export const Char = ({
    name = "basename",
    race = RacesEnum.HUMAN
}) => {
    const [character] = useState(
        () => new Character({ name, race })
    )

    return (
        <div className="char-box">
            <h1>{character.name}</h1>

            <div className="char-body">
                <BodyPartNode part={character.torso} />
            </div>
        </div>
    )
}
