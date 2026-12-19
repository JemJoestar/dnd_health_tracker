import { Torso } from "./BodyPart";
import { RacesEnum } from "./enums";

export class Character{
    constructor({race = RacesEnum.HUMAN, name}){
        this.torso = new Torso({race, generateFullBody:true})
        this.name = name 
    }
}