import { useState } from "react"
import { Arm } from "./ArmNodes"
import { Leg } from "./LegNodes"
import { Neck } from "./HeadNodes"
import { Tail, Wing } from "./AdditionalPartNodes"

export const TorsoNode = ({ torso }) => {
    const [hp, setHp] = useState(torso.hp)
    if (!torso) return <></>




    return (
        <div className="torso-container">

            <div className="torso">
                <span>{torso.name}</span>
                <span className="hp">{hp}</span>

                {torso.isDestroyed && <span>Brocken</span>}

                <button onClick={e => { torso.damage(); setHp(torso.hp) }}>-1</button>
                <div className="torso-children">

                    <Arm arm={torso.left_arm} />
                    <Arm arm={torso.right_arm} />
                    <Leg leg={torso.left_leg} />
                    <Leg leg={torso.right_leg} />
                    <Neck neck={torso.neck} />


                    <Wing wing={torso.left_wing} />
                    <Wing wing={torso.right_wing} />
                    <Tail tail={torso.tail} />


                </div>
            </div>
        </div>
    )
}