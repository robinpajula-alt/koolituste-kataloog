function CourseCard({ category, title, description, time}) {
    return (
        <article className="course-card">
            <p>{category}</p>
            <h3>{title}</h3>
            <p>{description}</p>
            <p>Maht: {time} tundi</p>
        </article>
    )
}

export default CourseCard