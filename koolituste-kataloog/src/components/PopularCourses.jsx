import CourseList from './CourseList'

function PopularCourses({ courses }) {
    const popularCourses = courses.filter((course) => course.popular)

    return (
        <section className="popular-courses">
            <h2>Populaarsed koolitused</h2>
            <CourseList courses={popularCourses} />
        </section>
    )
}

export default PopularCourses