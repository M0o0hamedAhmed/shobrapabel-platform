import type { Profession as ProfessionType } from "../../../types/Profession";
import Profession from "./Profession";

const professions: ProfessionType[] = [
  {
    id: 1,
    name: "مهندس برمجيات",
    description: "مهندس برمجيات متخصص في تطوير تطبيقات الويب والهاتف المحمول.",
    skills: ["JavaScript", "React", "Node.js"],
    salary: 80000,
    location: "الرياض، المملكة العربية السعودية",
  },
  {
    id: 2,
    name: "مهندس hardware",
    description: "مهندس hardware متخصص في تطوير الأجهزة والأنظمة.",
    skills: ["Python", "C++", "Assembly"],
    salary: 80000,
    location: "الرياض، المملكة العربية السعودية",
  },
];

function ProfessionsList() {
  return (
    <section className="professions-page" aria-labelledby="professions-heading">
      <div className="professions-page__heading">
        <span className="page-eyebrow">فرص شغل</span>
        <h1 id="professions-heading">المهن</h1>
        <p>تعرّف على المهن المتاحة والمهارات المطلوبة لكل واحدة.</p>
      </div>

      <div className="professions-grid">
        {professions.map(({ id, ...profession }) => (
          <Profession key={id} {...profession} />
        ))}
        <Profession {...professions[0]} salary={50}>
          Hello
        </Profession>
      </div>
    </section>
  );
}

export default ProfessionsList;
