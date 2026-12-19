import { Character } from "../non_jsx_scripts/classes/Character";
import { RacesEnum } from "../non_jsx_scripts/classes/enums";
import { TorsoNode } from "./TorsoNode";

export const Char = ({name = "basename", race = RacesEnum.HUMAN}) => {
    const character = new Character({ name, race })
    console.log(character)
    return (
        <div className="char-box">
            <h1>{character.name}</h1>

            <div className="char-body">
                <TorsoNode torso={character.torso}/>
            </div>
        </div>

    )
}