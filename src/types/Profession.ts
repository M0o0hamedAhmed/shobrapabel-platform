export type Profession = {
    id:number;
    name: string;
    description: string;
    skills: string[];
    salary: number;
    location: string;
    duration?: number;
}

export type NewProfession =  Omit<Profession, "id">;