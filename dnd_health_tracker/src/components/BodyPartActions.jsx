
import { useState } from "react"

export const BodyPartActions = ({ part, onUpdate, onClose }) => {
    const [injuryName, setInjuryName] = useState("")
    const [injuryEffect, setInjuryEffect] = useState("")

    const [abilityName, setAbilityName] = useState("")
    const [abilityEffect, setAbilityEffect] = useState("")

    const damage = () => {
        part.damage(1)
        onUpdate()
    }

    const heal = () => {
        part.heal(1)
        onUpdate()
    }

    const addInjury = () => {
        if (!injuryName.trim()) return

        part.addInjury({
            name: injuryName,
            effect: injuryEffect
        })

        setInjuryName("")
        setInjuryEffect("")
        onUpdate()
    }

    const addAbility = () => {
        if (!abilityName.trim()) return

        part.grantAbility({
            name: abilityName,
            effect: abilityEffect
        })

        setAbilityName("")
        setAbilityEffect("")
        onUpdate()
    }

    const cureInjury = (id) => {
        part.cureInjury(id)
        onUpdate()
    }

    const removeAbility = (id) => {
        part.removeAbility(id)
        onUpdate()
    }

    return (
        <div
            className="body-part-actions"
            onClick={e => e.stopPropagation()}
        >
            <div className="actions-header">
                <strong>{part.name}</strong>

                <button onClick={onClose}>
                    X
                </button>
            </div>

            <div className="actions-hp">
                HP: {part.hp}/{part.maxHp}
            </div>

            <div className="actions-buttons">
                <button onClick={damage}>
                    Damage -1
                </button>

                <button onClick={heal}>
                    Heal +1
                </button>
            </div>

            <hr />

            <h4>Injuries</h4>

            {part.injuries.map(injury => (
                <div key={injury.id} className="action-item">
                    <span>
                        {injury.name}: {injury.effect}
                    </span>

                    <button onClick={() => cureInjury(injury.id)}>
                        Cure
                    </button>
                </div>
            ))}

            <input
                value={injuryName}
                onChange={e => setInjuryName(e.target.value)}
                placeholder="Injury name"
            />

            <input
                value={injuryEffect}
                onChange={e => setInjuryEffect(e.target.value)}
                placeholder="Injury effect"
            />

            <button onClick={addInjury}>
                Add injury
            </button>

            <hr />

            <h4>Special abilities</h4>

            {part.specialAbilities.map(ability => (
                <div key={ability.id} className="action-item">
                    <span>
                        {ability.name}: {ability.effect}
                    </span>

                    <button onClick={() => removeAbility(ability.id)}>
                        Remove
                    </button>
                </div>
            ))}

            <input
                value={abilityName}
                onChange={e => setAbilityName(e.target.value)}
                placeholder="Ability name"
            />

            <input
                value={abilityEffect}
                onChange={e => setAbilityEffect(e.target.value)}
                placeholder="Ability effect"
            />

            <button onClick={addAbility}>
                Add ability
            </button>
        </div>
    )
}
