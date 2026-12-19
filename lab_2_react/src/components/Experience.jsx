export default function Experience() {
    return (
        <section className="bg-[#101814] text-gray-300 p-6
            border border-[#273831] rounded-xl
            hover:border-[#65ffa3] hover:-translate-y-1
            hover:shadow-lg transition duration-300">

            <h2 className="text-xl font-bold text-white mb-4">
                <span className="text-[#65ffa3] text-sm font-mono">
                    04 /
                </span>
                {' '}Досвід роботи
            </h2>

            <ul className="list-disc pl-5 space-y-2
                marker:text-[#65ffa3]">

                <li>Створення та налаштування баз даних.</li>

                <li>
                    Розробка вебсторінок за допомогою HTML та PHP.
                </li>

                <li>
                    Моделювання локальних мереж у Cisco Packet Tracer.
                </li>

            </ul>

        </section>
    );
}