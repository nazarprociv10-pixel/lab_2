export default function About() {
    return (
        <section className="bg-[#101814] text-gray-300 p-6
            border border-[#273831] rounded-xl
            hover:border-[#65ffa3] hover:-translate-y-1
            hover:shadow-lg transition duration-300">

            <h2 className="text-xl font-bold text-white mb-4">
                <span className="text-[#65ffa3] text-sm font-mono">
                    01 / 
                </span>
                {' '}Про себе
            </h2>

            <p>
                Навчаюся у Львівській політехніці.
                Цікавлюся кібербезпекою, комп'ютерними
                мережами та вебпрограмуванням.
            </p>

        </section>
    );
}