import CourseCard from './CourseCard';
function CourseList() {
    return (
    <section id="koolitused" className="course-list">
    <CourseCard
        category="PROGRAMMEERIMINE"
        title="Veebiarenduse alused"
        description="Õpi looma veebilehti HTML-i, CSS-i ja JavaScriptiga."
        time="24"
    />
    <CourseCard
        category="ANDMEANALÜÜS"
        title="Andmete analüüs Pythoniga"
        description="Andmete töötlemine ja lihtsam visualiseerimine."
        time="30"
    />
    <CourseCard
        category="DISAIN"
        title="Kasutajaliidese kujundamine"
        description="Hea kasutajaliidese põhimõtted ja lihtsad prototüübid."
        time="18"
    />
    <CourseCard
        category="PROGRAMMEERIMINE"
        title="Reacti sissejuhatus"
        description="Komponendid ja nende kasutamine veebirakenduses."
        time="20"
    />
    <CourseCard
        category="ANDMEANALÜÜS"
        title="Andmete visualiseerimine"
        description="Graafikute ja diagrammide loomine andmetest."
        time="16"
    />
    <CourseCard
        category="DISAIN"
        title="Veebilehe kujunduse alused"
        description="Värvid, tüpograafia ja lehe paigutus."
        time="12"
    />
</section>
)}
export default CourseList