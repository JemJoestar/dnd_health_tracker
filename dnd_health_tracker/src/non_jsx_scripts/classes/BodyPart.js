
import { PartTypeEnum, RacesEnum } from "./enums"

// --------------------------------------------------
// Helper classes
// --------------------------------------------------

let nextId = 1

class Injury {
    constructor({ name, effect }) {
        this.id = nextId++
        this.name = name
        this.effect = effect
    }
}

class SpecialAbility {
    constructor({ name, effect }) {
        this.id = nextId++
        this.name = name
        this.effect = effect
    }
}

// --------------------------------------------------
// Base class
// --------------------------------------------------

class BodyPart {
    isDestroyed = false
    parent = null
    specialAbilities = []

    constructor({
        hp,
        name,
        partType,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = []
    }) {
        this.hp = hp
        this.maxHp = hp
        this.name = name
        this.partType = partType
        this.race = race
        this.orientation = orientation
        this.injuries = injuries
    }

    addChild(child) {
        if (child) {
            child.parent = this
        }
        return child
    }

    addInjury({ name, effect }) {
        this.injuries.push(new Injury({ name, effect }))
    }

    cureInjury(id) {
        this.injuries = this.injuries.filter(e => e.id !== id)
    }

    grantAbility({ name, effect }) {
        this.specialAbilities.push(
            new SpecialAbility({ name, effect })
        )
    }

    removeAbility(id) {
        this.specialAbilities = this.specialAbilities.filter(
            e => e.id !== id
        )
    }

    damage(amount = 1) {
        if (this.isDestroyed || amount <= 0) return

        this.hp = Math.max(0, this.hp - amount)

        if (this.hp === 0) {
            this.isDestroyed = true
        }
    }

    heal(amount = 1) {
        if (amount <= 0) return

        this.hp = Math.min(this.maxHp, this.hp + amount)

        if (this.hp > 0) {
            this.isDestroyed = false
        }
    }
}



// --------------------------------------------------
// Torso
// --------------------------------------------------

class Torso extends BodyPart {
    neck = null
    heart = null
    lungs = null
    left_kidney = null
    right_kidney = null

    left_arm = null
    right_arm = null

    left_leg = null
    right_leg = null

    left_wing = null
    right_wing = null

    tail = null

    constructor({
        hp = 20,
        name = "Torso",
        partType = PartTypeEnum.TORSO,
        race = RacesEnum.HUMAN,
        injuries = [],
        generateFullBody = false
    } = {}) {
        super({ hp, name, partType, race, injuries })

        if (!generateFullBody) return

        this.neck = this.addChild(new Neck({
            race,
            generateFullBody: true
        }))

        this.heart = this.addChild(new Heart({ race }))
        this.lungs = this.addChild(new Lungs({ race }))

        this.left_kidney = this.addChild(new Kidney({
            race,
            partType: PartTypeEnum.LEFT_KIDNEY
        }))

        this.right_kidney = this.addChild(new Kidney({
            race,
            partType: PartTypeEnum.RIGHT_KIDNEY
        }))

        this.left_arm = this.addChild(new Arm({
            race,
            partType: PartTypeEnum.LEFT_ARM,
            orientation: "left",
            generateFullBody: true
        }))

        this.right_arm = this.addChild(new Arm({
            race,
            partType: PartTypeEnum.RIGHT_ARM,
            orientation: "right",
            generateFullBody: true
        }))

        this.left_leg = this.addChild(new Leg({
            race,
            partType: PartTypeEnum.LEFT_LEG,
            orientation: "left",
            generateFullBody: true
        }))

        this.right_leg = this.addChild(new Leg({
            race,
            partType: PartTypeEnum.RIGHT_LEG,
            orientation: "right",
            generateFullBody: true
        }))

        switch (race) {
            case RacesEnum.AARAKOCRA:
                this.left_wing = this.addChild(new Wing({
                    race,
                    orientation: "left",
                    partType: PartTypeEnum.LEFT_WING
                }))

                this.right_wing = this.addChild(new Wing({
                    race,
                    orientation: "right",
                    partType: PartTypeEnum.RIGHT_WING
                }))

                this.tail = this.addChild(new Tail({ race }))
                break

            case RacesEnum.TIEFLING:
            case RacesEnum.TABAXI:
                this.tail = this.addChild(new Tail({ race }))
                break
        }
    }
}

// --------------------------------------------------
// Internal organs
// --------------------------------------------------

class Heart extends BodyPart {
    constructor({
        hp = 5,
        name = "Heart",
        partType = PartTypeEnum.HEART,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

class Lungs extends BodyPart {
    constructor({
        hp = 5,
        name = "Lungs",
        partType = PartTypeEnum.LUNGS,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

class Kidney extends BodyPart {
    constructor({
        hp = 5,
        name,
        partType = PartTypeEnum.LEFT_KIDNEY,
        race = RacesEnum.HUMAN,
        injuries = [],
        orientation = "left"
    } = {}) {
        if (PartTypeEnum.LEFT_KIDNEY === partType) {
            name = "Left Kidney"
            orientation = "left"
        } else {
            name = "Right Kidney"
            orientation = "right"
        }
        super({ hp, name, partType, race, injuries, orientation })

    }
}

// --------------------------------------------------
// Neck and Head
// --------------------------------------------------

class Neck extends BodyPart {
    head = null

    constructor({
        hp = 10,
        name = "Neck",
        partType = PartTypeEnum.NECK,
        race = RacesEnum.HUMAN,
        injuries = [],
        generateFullBody = false
    } = {}) {
        super({ hp, name, partType, race, injuries })

        if (generateFullBody) {
            this.head = this.addChild(new Head({
                race,
                generateFullBody: true
            }))
        }
    }
}

class Head extends BodyPart {
    left_eye = null
    right_eye = null
    left_ear = null
    right_ear = null

    mouth = null
    nose = null
    brain = null

    horns = []

    constructor({
        hp = 15,
        name = "Head",
        partType = PartTypeEnum.HEAD,
        race = RacesEnum.HUMAN,
        injuries = [],
        generateFullBody = false
    } = {}) {
        super({ hp, name, partType, race, injuries })

        if (!generateFullBody) return

        this.left_eye = this.addChild(new Eye({
            race,
            orientation: "left"
        }))

        this.right_eye = this.addChild(new Eye({
            race,
            orientation: "right"
        }))

        this.left_ear = this.addChild(new Ear({
            race,
            orientation: "left"
        }))

        this.right_ear = this.addChild(new Ear({
            race,
            orientation: "right"
        }))

        this.mouth = this.addChild(new Mouth({ race }))
        this.brain = this.addChild(new Brain({ race }))

        switch (race) {
            case RacesEnum.AARAKOCRA:
            case RacesEnum.WARFORGED:
                this.nose = null
                break

            default:
                this.nose = this.addChild(new Nose({ race }))
                break
        }

        if (race === RacesEnum.TIEFLING) {
            this.horns = [
                this.addChild(new Horn({
                    race,
                    orientation: "left"
                })),
                this.addChild(new Horn({
                    race,
                    orientation: "right"
                }))
            ]
        }
    }
}

// --------------------------------------------------
// Head parts
// --------------------------------------------------

class Mouth extends BodyPart {
    constructor({
        hp = 3,
        name = "Mouth",
        partType = PartTypeEnum.MOUTH,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

class Ear extends BodyPart {
    constructor({
        hp = 2,
        name = "Ear",
        partType = PartTypeEnum.EAR,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

class Eye extends BodyPart {
    constructor({
        hp = 2,
        name = "Eye",
        partType = PartTypeEnum.EYE,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

class Nose extends BodyPart {
    constructor({
        hp = 2,
        name = "Nose",
        partType = PartTypeEnum.NOSE,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

class Brain extends BodyPart {
    constructor({
        hp = 5,
        name = "Brain",
        partType = PartTypeEnum.BRAIN,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

// --------------------------------------------------
// Arms
// --------------------------------------------------

class Arm extends BodyPart {
    forearm = null

    constructor({
        hp = 8,
        name,
        partType = PartTypeEnum.LEFT_ARM,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = [],
        generateFullBody = false
    } = {}) {
        name ??= orientation === "right" ? "Right Arm" : "Left Arm"

        super({ hp, name, partType, race, orientation, injuries })

        if (generateFullBody) {
            this.forearm = this.addChild(new Forearm({
                race,
                orientation, generateFullBody: true
            }))


        }
    }
}

class Forearm extends BodyPart {
    hand = null
    constructor({
        hp = 6,
        name = "Forearm",
        partType = PartTypeEnum.FOREARM,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = [],
        generateFullBody
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
        if (generateFullBody) {
            this.hand = this.addChild(new Hand({
                race,
                orientation,
                generateFullBody: true
            }))
        }
    }
}

class Hand extends BodyPart {
    fingers = []

    constructor({
        hp = 5,
        name = "Hand",
        partType = PartTypeEnum.HAND,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = [],
        generateFullBody = false
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })

        if (generateFullBody) {
            for (let i = 0; i < 5; i++) {
                this.fingers.push(this.addChild(new Finger({
                    race,
                    orientation,
                    name: `Finger ${i + 1}`
                })))
            }
        }
    }
}

class Finger extends BodyPart {
    constructor({
        hp = 1,
        name = "Finger",
        partType = PartTypeEnum.FINGER,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

// --------------------------------------------------
// Legs
// --------------------------------------------------

class Leg extends BodyPart {
    foot = null

    constructor({
        hp = 10,
        name,
        partType = PartTypeEnum.LEFT_LEG,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = [],
        generateFullBody = false
    } = {}) {
        name ??= orientation === "right" ? "Right Leg" : "Left Leg"

        super({ hp, name, partType, race, orientation, injuries })

        if (generateFullBody) {
            this.foot = this.addChild(new Foot({
                race,
                orientation,
                generateFullBody: true
            }))
        }
    }
}

class Foot extends BodyPart {
    toes = []

    constructor({
        hp = 5,
        name = "Foot",
        partType = PartTypeEnum.FOOT,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = [],
        generateFullBody = false
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })

        if (generateFullBody) {
            for (let i = 0; i < 5; i++) {
                this.toes.push(this.addChild(new Toe({
                    race,
                    orientation,
                    name: `Toe ${i + 1}`
                })))
            }
        }
    }
}

class Toe extends BodyPart {
    constructor({
        hp = 1,
        name = "Toe",
        partType = PartTypeEnum.TOE,
        race = RacesEnum.HUMAN,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

// --------------------------------------------------
// Additional body parts
// --------------------------------------------------

class Wing extends BodyPart {
    constructor({
        hp = 10,
        name = "Wing",
        partType = PartTypeEnum.LEFT_WING,
        race = RacesEnum.AARAKOCRA,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

class Tail extends BodyPart {
    constructor({
        hp = 8,
        name = "Tail",
        partType = PartTypeEnum.TAIL,
        race = RacesEnum.HUMAN,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, injuries })
    }
}

class Horn extends BodyPart {
    constructor({
        hp = 3,
        name = "Horn",
        partType = PartTypeEnum.HORN,
        race = RacesEnum.TIEFLING,
        orientation = null,
        injuries = []
    } = {}) {
        super({ hp, name, partType, race, orientation, injuries })
    }
}

export {
    BodyPart,
    Torso,
    Heart,
    Lungs,
    Kidney,
    Neck,
    Head,
    Mouth,
    Ear,
    Eye,
    Nose,
    Brain,
    Arm,
    Forearm,
    Hand,
    Finger,
    Leg,
    Foot,
    Toe,
    Wing,
    Tail,
    Horn,
    Injury,
    SpecialAbility
}

