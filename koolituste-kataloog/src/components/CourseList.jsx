import CourseCard from './CourseCard'

function CourseList({ courses }) {
    return (
        <div className="course-list">
            {courses.map((course) => (
                <CourseCard
                    key={course.id}
                    category={course.category}
                    title={course.title}
                    description={course.description}
                    time={course.time}
                />
            ))}
        </div>
    )
}

export default CourseList