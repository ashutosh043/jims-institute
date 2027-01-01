function SectionTitle({ subtitle, title, description }) {
    return (
        <>
            <div className="section-title">
                <span>{subtitle}</span>
                <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold">{title}</h2>
                <p class="mt-3">{description}</p>

            </div>

        </>
    ) 
}

export default SectionTitle;